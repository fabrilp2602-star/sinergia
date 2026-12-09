import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendAuditLog, generateId, mutateDatabase } from '@/server/db/store';
import { checkRateLimit, getClientIp } from '@/server/security/rate-limit';
import type { LeadRecord, OrderRecord, PaymentRecord } from '@/types/platform';

interface TransferPayload {
  customerName?: string;
  customerContact?: string;
  concept?: string;
  amountUsd?: number;
  bankReceiptNumber?: string;
  notes?: string;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit('payment_transfer', ip, 12, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Demasiados registros seguidos. Intenta nuevamente en unos minutos.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  let body: TransferPayload;
  try {
    body = (await request.json()) as TransferPayload;
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }

  const customerName = typeof body.customerName === 'string' ? body.customerName.trim() : '';
  const customerContact =
    typeof body.customerContact === 'string' ? body.customerContact.trim() : '';
  const concept = typeof body.concept === 'string' ? body.concept.trim() : '';
  const bankReceiptNumber =
    typeof body.bankReceiptNumber === 'string' ? body.bankReceiptNumber.trim() : '';
  const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 400) : '';
  const amountUsd = typeof body.amountUsd === 'number' ? body.amountUsd : Number(body.amountUsd);

  if (customerName.length < 2 || customerName.length > 100) {
    return NextResponse.json({ error: 'Ingresa tu nombre completo.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customerContact)) {
    return NextResponse.json(
      { error: 'Ingresa un correo electrónico válido para enviarte confirmación.' },
      { status: 400 }
    );
  }
  if (!Number.isFinite(amountUsd) || amountUsd < 1 || amountUsd > 100000) {
    return NextResponse.json(
      { error: 'El monto debe ser un valor válido entre USD 1 y USD 100,000.' },
      { status: 400 }
    );
  }
  if (bankReceiptNumber.length < 4 || bankReceiptNumber.length > 60) {
    return NextResponse.json(
      { error: 'Ingresa el número de comprobante o referencia de la transferencia.' },
      { status: 400 }
    );
  }
  if (concept.length < 3 || concept.length > 140) {
    return NextResponse.json({ error: 'Indica el concepto del pago.' }, { status: 400 });
  }

  const now = new Date().toISOString();
  const orderId = generateId('ord');
  const paymentId = generateId('pay');
  const reference = `SIN-${new Date().getFullYear()}-${crypto
    .randomBytes(3)
    .toString('hex')
    .toUpperCase()}`;

  await mutateDatabase((db) => {
    const order: OrderRecord = {
      id: orderId,
      reference,
      customerName,
      customerContact,
      concept,
      amountUsd: Number(amountUsd.toFixed(2)),
      currency: 'USD',
      status: 'pendiente_verificacion',
      createdAt: now,
      updatedAt: now,
    };

    const payment: PaymentRecord = {
      id: paymentId,
      orderId,
      reference,
      idempotencyKey: `pichincha_${bankReceiptNumber}_${amountUsd.toFixed(2)}`,
      customerName,
      customerContact,
      concept,
      provider: 'banco_pichincha',
      bankReceiptNumber,
      amountUsd: Number(amountUsd.toFixed(2)),
      currency: 'USD',
      status: 'pendiente_verificacion',
      notes: notes || 'Transferencia registrada a cuenta 2204511945 (Banco del Pichincha).',
      createdAt: now,
      updatedAt: now,
    };

    db.orders.unshift(order);
    db.payments.unshift(payment);

    // Vincula automaticamente al CRM si el cliente aun no existe como lead
    const existingLead = db.leads.find(
      (lead) => lead.contact.toLowerCase() === customerContact.toLowerCase()
    );
    if (existingLead) {
      existingLead.updatedAt = now;
      existingLead.activities.unshift({
        id: generateId('act'),
        at: now,
        actor: 'pagos_transferencia',
        type: 'payment',
        summary: `Comprobante Banco del Pichincha (${bankReceiptNumber}) registrado por USD ${amountUsd.toFixed(2)} — pendiente de verificación.`,
      });
    } else {
      const leadId = generateId('lead');
      const newLead: LeadRecord = {
        id: leadId,
        name: customerName,
        organization: '',
        contact: customerContact,
        channel: 'pagos',
        interest: concept,
        budgetRange: `USD ${amountUsd.toFixed(2)}`,
        summary: `Registro de comprobante de transferencia Banco del Pichincha Nº ${bankReceiptNumber}.`,
        stage: 'negociacion',
        priority: 'alta',
        assignee: 'Finanzas',
        nextAction: `Verificar ingreso en Banco del Pichincha cuenta 2204511945 (Ref ${reference}).`,
        consentRecorded: true,
        createdAt: now,
        updatedAt: now,
        activities: [
          {
            id: generateId('act'),
            at: now,
            actor: 'pagos_transferencia',
            type: 'payment',
            summary: `Comprobante ${bankReceiptNumber} registrado (Ref ${reference}) — pendiente de verificación bancaria.`,
          },
        ],
      };
      db.leads.unshift(newLead);
    }

    appendAuditLog(db, {
      actor: 'public_payment_transfer',
      role: 'public',
      action: 'erp.payment.transfer_submitted',
      entity: 'payment',
      entityId: paymentId,
      outcome: 'success',
      detail: `Banco del Pichincha · Ref ${reference} · USD ${amountUsd.toFixed(2)}`,
    });
  });

  return NextResponse.json(
    {
      ok: true,
      orderId,
      paymentId,
      reference,
      status: 'pendiente_verificacion',
      message:
        'Comprobante registrado en nuestro ERP. Queda en estado "Pendiente de verificación" hasta confirmar el depósito en la cuenta 2204511945 del Banco del Pichincha.',
    },
    { status: 201 }
  );
}
