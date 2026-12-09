import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendAuditLog, generateId, mutateDatabase } from '@/server/db/store';
import {
  createPayPhoneCheckout,
  createStripeCheckout,
} from '@/server/payments/providers';
import { checkRateLimit, getClientIp } from '@/server/security/rate-limit';
import { siteConfig } from '@/lib/site-config';
import type { OrderRecord, PaymentRecord } from '@/types/platform';

interface CheckoutPayload {
  provider?: 'payphone' | 'stripe';
  customerName?: string;
  customerEmail?: string;
  concept?: string;
  amountUsd?: number;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit('payment_checkout', ip, 12, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Demasiadas solicitudes de pago. Intenta nuevamente en unos minutos.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  let body: CheckoutPayload;
  try {
    body = (await request.json()) as CheckoutPayload;
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }

  const provider = body.provider;
  if (provider !== 'payphone' && provider !== 'stripe') {
    return NextResponse.json(
      { error: 'Selecciona PayPhone (Ecuador) o Stripe (Internacional).' },
      { status: 400 }
    );
  }

  const customerName = typeof body.customerName === 'string' ? body.customerName.trim() : '';
  const customerEmail =
    typeof body.customerEmail === 'string' ? body.customerEmail.trim() : '';
  const concept = typeof body.concept === 'string' ? body.concept.trim() : '';
  const amountUsd = typeof body.amountUsd === 'number' ? body.amountUsd : Number(body.amountUsd);

  if (customerName.length < 2 || customerName.length > 100) {
    return NextResponse.json({ error: 'Ingresa tu nombre completo.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customerEmail)) {
    return NextResponse.json({ error: 'Ingresa un correo electrónico válido.' }, { status: 400 });
  }
  if (!Number.isFinite(amountUsd) || amountUsd < 1 || amountUsd > 100000) {
    return NextResponse.json(
      { error: 'El monto debe estar entre USD 1 y USD 100,000.' },
      { status: 400 }
    );
  }
  if (concept.length < 3 || concept.length > 140) {
    return NextResponse.json({ error: 'Indica el concepto del pago.' }, { status: 400 });
  }

  const orderId = generateId('ord');
  const paymentId = generateId('pay');
  const idempotencyKey = `chk_${crypto.randomBytes(8).toString('hex')}`;
  const reference = `SIN-${new Date().getFullYear()}-${crypto
    .randomBytes(3)
    .toString('hex')
    .toUpperCase()}`;

  const originUrl =
    process.env.APP_URL?.trim().replace(/\/$/, '') || siteConfig.baseUrl;

  const result =
    provider === 'payphone'
      ? await createPayPhoneCheckout({
          orderId,
          reference,
          amountUsd: Number(amountUsd.toFixed(2)),
          concept,
          customerEmail,
          customerName,
          idempotencyKey,
          originUrl,
        })
      : await createStripeCheckout({
          orderId,
          reference,
          amountUsd: Number(amountUsd.toFixed(2)),
          concept,
          customerEmail,
          customerName,
          idempotencyKey,
          originUrl,
        });

  if (!result.configured || !result.checkoutUrl) {
    return NextResponse.json(
      {
        ok: false,
        configured: result.configured,
        provider,
        missingEnvVars: result.missingEnvVars ?? [],
        error: result.error ?? 'Pasarela pendiente de configuración.',
      },
      { status: result.configured ? 502 : 503 }
    );
  }

  const now = new Date().toISOString();
  await mutateDatabase((db) => {
    const order: OrderRecord = {
      id: orderId,
      reference,
      customerName,
      customerContact: customerEmail,
      concept,
      amountUsd: Number(amountUsd.toFixed(2)),
      currency: 'USD',
      status: 'abierta',
      createdAt: now,
      updatedAt: now,
    };

    const payment: PaymentRecord = {
      id: paymentId,
      orderId,
      reference,
      idempotencyKey,
      customerName,
      customerContact: customerEmail,
      concept,
      provider,
      providerOperationId: result.providerOperationId,
      amountUsd: Number(amountUsd.toFixed(2)),
      currency: 'USD',
      status: 'pendiente',
      createdAt: now,
      updatedAt: now,
    };

    db.orders.unshift(order);
    db.payments.unshift(payment);
    appendAuditLog(db, {
      actor: 'public_checkout',
      role: 'public',
      action: `erp.checkout.${provider}_created`,
      entity: 'payment',
      entityId: paymentId,
      outcome: 'success',
      detail: `Ref ${reference} · USD ${amountUsd.toFixed(2)}`,
    });
  });

  return NextResponse.json({
    ok: true,
    provider,
    orderId,
    reference,
    checkoutUrl: result.checkoutUrl,
  });
}
