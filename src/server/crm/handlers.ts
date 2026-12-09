import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { generateSupportReply } from '@/server/ai/gemini-client';
import { appendAuditLog, generateId, mutateDatabase } from '@/server/db/store';
import type { SessionActor } from '@/server/security/auth';
import type {
  ClientRecord,
  LeadPriority,
  LeadStage,
  MediaAssetRecord,
  ProjectRecord,
  ProjectStatus,
  QuoteItem,
  QuoteRecord,
  QuoteStatus,
  TaskRecord,
  TaskStatus,
} from '@/types/platform';

const VALID_LEAD_STAGES = new Set<LeadStage>([
  'nuevo',
  'contactado',
  'calificado',
  'propuesta',
  'negociacion',
  'ganado',
  'no_concretado',
  'archivado',
]);

const VALID_PROJECT_STATUSES = new Set<ProjectStatus>([
  'descubrimiento',
  'planificacion',
  'diseno',
  'desarrollo',
  'revision',
  'entregado',
  'en_pausa',
  'cancelado',
]);

const VALID_TASK_STATUSES = new Set<TaskStatus>([
  'pendiente',
  'en_progreso',
  'bloqueada',
  'completada',
]);

const VALID_QUOTE_STATUSES = new Set<QuoteStatus>([
  'borrador',
  'enviada',
  'vista',
  'aceptada',
  'rechazada',
  'vencida',
]);

export async function createProjectRecord(actor: SessionActor, body: Record<string, unknown>) {
  const now = new Date().toISOString();
  const name = String(body.name ?? '').trim().slice(0, 120);
  const clientId = String(body.clientId ?? '').trim();
  const serviceType = String(body.serviceType ?? 'Sitio web / Software').trim().slice(0, 80);
  const scopeSummary = String(body.scopeSummary ?? '').trim().slice(0, 500);
  if (name.length < 2) {
    return NextResponse.json({ error: 'Nombre del proyecto requerido.' }, { status: 400 });
  }

  const created = await mutateDatabase((db) => {
    const client = db.clients.find((c) => c.id === clientId);
    const record: ProjectRecord = {
      id: generateId('prj'),
      clientId: client?.id ?? 'interno',
      clientName: client?.name ?? String(body.clientName ?? 'SinergIA Tech').trim().slice(0, 100),
      name,
      serviceType,
      status: 'descubrimiento',
      assignee: actor.email,
      scopeSummary,
      createdAt: now,
      updatedAt: now,
    };
    db.projects.unshift(record);
    appendAuditLog(db, {
      actor: actor.email,
      role: actor.role,
      action: 'erp.project.created',
      entity: 'project',
      entityId: record.id,
      outcome: 'success',
    });
    return record;
  });

  return NextResponse.json({ ok: true, project: created }, { status: 201 });
}

export async function createTaskRecord(actor: SessionActor, body: Record<string, unknown>) {
  const now = new Date().toISOString();
  const title = String(body.title ?? '').trim().slice(0, 140);
  const projectId = String(body.projectId ?? '').trim();
  if (title.length < 2 || !projectId) {
    return NextResponse.json({ error: 'Título y proyecto requeridos.' }, { status: 400 });
  }

  const created = await mutateDatabase((db) => {
    const task: TaskRecord = {
      id: generateId('tsk'),
      projectId,
      title,
      assignee: actor.email,
      priority: (['alta', 'media', 'baja'].includes(String(body.priority))
        ? body.priority
        : 'media') as LeadPriority,
      status: 'pendiente',
      dueDate: typeof body.dueDate === 'string' && body.dueDate ? body.dueDate.slice(0, 30) : undefined,
      createdAt: now,
    };
    db.tasks.unshift(task);
    appendAuditLog(db, {
      actor: actor.email,
      role: actor.role,
      action: 'erp.task.created',
      entity: 'task',
      entityId: task.id,
      outcome: 'success',
    });
    return task;
  });

  return NextResponse.json({ ok: true, task: created }, { status: 201 });
}

export async function createQuoteRecord(actor: SessionActor, body: Record<string, unknown>) {
  const now = new Date().toISOString();
  const clientOrLeadName = String(body.clientOrLeadName ?? '').trim().slice(0, 120);
  const contact = String(body.contact ?? '').trim().slice(0, 120);
  const rawItems = Array.isArray(body.items) ? (body.items as QuoteItem[]) : [];
  const taxRatePercent = Math.min(30, Math.max(0, Number(body.taxRatePercent ?? 0)));

  const items = rawItems
    .filter((i) => i && typeof i.description === 'string' && i.description.trim().length > 0)
    .map((i) => ({
      description: i.description.trim().slice(0, 140),
      quantity: Math.max(1, Math.min(100, Number(i.quantity) || 1)),
      unitPriceUsd: Math.max(0, Math.min(100000, Number(i.unitPriceUsd) || 0)),
    }));

  if (!clientOrLeadName || items.length === 0) {
    return NextResponse.json(
      { error: 'Indica cliente y al menos una línea de servicio.' },
      { status: 400 }
    );
  }

  const subtotalUsd = items.reduce((sum, i) => sum + i.quantity * i.unitPriceUsd, 0);
  const taxUsd = (subtotalUsd * taxRatePercent) / 100;
  const totalUsd = subtotalUsd + taxUsd;

  const created = await mutateDatabase((db) => {
    const quote: QuoteRecord = {
      id: generateId('quo'),
      code: `COT-${new Date().getFullYear()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`,
      clientOrLeadName,
      contact,
      items,
      taxRatePercent,
      subtotalUsd: Number(subtotalUsd.toFixed(2)),
      taxUsd: Number(taxUsd.toFixed(2)),
      totalUsd: Number(totalUsd.toFixed(2)),
      status: 'borrador',
      notes: String(body.notes ?? '').trim().slice(0, 500),
      createdAt: now,
      updatedAt: now,
    };
    db.quotes.unshift(quote);
    appendAuditLog(db, {
      actor: actor.email,
      role: actor.role,
      action: 'erp.quote.created',
      entity: 'quote',
      entityId: quote.id,
      outcome: 'success',
      detail: `${quote.code} · USD ${quote.totalUsd.toFixed(2)}`,
    });
    return quote;
  });

  return NextResponse.json({ ok: true, quote: created }, { status: 201 });
}

export async function createMediaRecord(actor: SessionActor, body: Record<string, unknown>) {
  const now = new Date().toISOString();
  const title = String(body.title ?? '').trim();
  const url = String(body.url ?? '').trim();
  const altText = String(body.altText ?? '').trim();
  const type = (['image', 'video', 'document'].includes(String(body.type))
    ? body.type
    : 'image') as MediaAssetRecord['type'];

  const isAllowedUrl = url.startsWith('/') || url.startsWith('https://');
  if (!title || !isAllowedUrl) {
    return NextResponse.json(
      { error: 'Título y URL segura (/ruta o https://...) requeridos.' },
      { status: 400 }
    );
  }

  const created = await mutateDatabase((db) => {
    const asset: MediaAssetRecord = {
      id: generateId('med'),
      title: title.slice(0, 100),
      type,
      url: url.slice(0, 300),
      altText: altText.slice(0, 180) || title,
      brandUnit: 'SinergIA Tech',
      reviewStatus: 'aprobado',
      createdAt: now,
    };
    db.mediaAssets.unshift(asset);
    appendAuditLog(db, {
      actor: actor.email,
      role: actor.role,
      action: 'cms.media.added',
      entity: 'media_asset',
      entityId: asset.id,
      outcome: 'success',
    });
    return asset;
  });

  return NextResponse.json({ ok: true, asset: created }, { status: 201 });
}

export async function runWhatsAppAiTest(
  actor: SessionActor,
  body: Record<string, unknown>
) {
  const now = new Date().toISOString();
  const phone = String(body.phone ?? '+593999000000').replace(/[^\d+]/g, '').slice(0, 24);
  const senderName = String(body.senderName ?? 'Prueba WhatsApp CRM').trim().slice(0, 80);
  const message = String(body.message ?? '').trim().slice(0, 1000);
  if (message.length < 2) {
    return NextResponse.json({ error: 'Escribe un mensaje de prueba.' }, { status: 400 });
  }

  let aiReply: string;
  try {
    aiReply = await generateSupportReply(message, [], 'whatsapp_ia');
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'No se pudo generar respuesta de Gemini para WhatsApp.',
      },
      { status: 503 }
    );
  }

  await mutateDatabase((db) => {
    const leadId = generateId('lead');
    db.leads.unshift({
      id: leadId,
      name: senderName,
      organization: '',
      contact: phone,
      channel: 'whatsapp_ia',
      interest: 'Consulta vía WhatsApp IA',
      budgetRange: 'Por definir',
      summary: message,
      stage: 'nuevo',
      priority: 'alta',
      assignee: actor.email,
      nextAction: 'Revisar respuesta IA de WhatsApp.',
      consentRecorded: true,
      createdAt: now,
      updatedAt: now,
      activities: [
        {
          id: generateId('act'),
          at: now,
          actor: 'whatsapp_ia',
          type: 'whatsapp',
          summary: `Prueba local WhatsApp IA ejecutada por ${actor.email}.`,
        },
      ],
    });

    db.conversations.unshift({
      id: generateId('conv'),
      channel: 'whatsapp_ia',
      participantLabel: senderName,
      externalPhone: phone,
      linkedLeadId: leadId,
      messages: [
        { id: generateId('msg'), role: 'user', text: message, at: now },
        { id: generateId('msg'), role: 'assistant', text: aiReply, at: now },
      ],
      updatedAt: now,
    });

    appendAuditLog(db, {
      actor: actor.email,
      role: actor.role,
      action: 'crm.whatsapp.test_simulated',
      entity: 'lead',
      entityId: leadId,
      outcome: 'success',
    });
  });

  return NextResponse.json({ ok: true, aiReply }, { status: 201 });
}

export async function patchLeadRecord(
  actor: SessionActor,
  id: string,
  body: Record<string, unknown>
) {
  const now = new Date().toISOString();
  if (typeof body.stage === 'string' && !VALID_LEAD_STAGES.has(body.stage as LeadStage)) {
    return NextResponse.json({ error: 'Etapa de CRM no válida.' }, { status: 400 });
  }

  const updated = await mutateDatabase((db) => {
    const lead = db.leads.find((item) => item.id === id);
    if (!lead) return null;

    if (typeof body.stage === 'string') {
      lead.stage = body.stage as LeadStage;
      lead.activities.unshift({
        id: generateId('act'),
        at: now,
        actor: actor.email,
        type: 'stage_changed',
        summary: `Etapa actualizada a "${body.stage}".`,
      });
    }
    if (typeof body.note === 'string' && body.note.trim()) {
      lead.activities.unshift({
        id: generateId('act'),
        at: now,
        actor: actor.email,
        type: 'note',
        summary: body.note.trim().slice(0, 400),
      });
    }
    if (body.convertToClient === true && !lead.convertedClientId) {
      const client: ClientRecord = {
        id: generateId('cli'),
        name: lead.name,
        organization: lead.organization,
        contact: lead.contact,
        sourceLeadId: lead.id,
        createdAt: now,
      };
      db.clients.unshift(client);
      lead.convertedClientId = client.id;
      lead.stage = 'ganado';
      lead.activities.unshift({
        id: generateId('act'),
        at: now,
        actor: actor.email,
        type: 'stage_changed',
        summary: `Lead convertido a Cliente (${client.id}).`,
      });
    }
    lead.updatedAt = now;
    appendAuditLog(db, {
      actor: actor.email,
      role: actor.role,
      action: 'crm.lead.updated',
      entity: 'lead',
      entityId: lead.id,
      outcome: 'success',
    });
    return lead;
  });

  if (!updated) return NextResponse.json({ error: 'Lead no encontrado.' }, { status: 404 });
  return NextResponse.json({ ok: true, lead: updated });
}

export async function patchPaymentVerify(
  actor: SessionActor,
  id: string,
  body: Record<string, unknown>
) {
  const now = new Date().toISOString();
  const decision = body.decision === 'approve' ? 'approve' : 'reject';
  const updated = await mutateDatabase((db) => {
    const payment = db.payments.find((p) => p.id === id);
    if (!payment) return null;

    payment.status = decision === 'approve' ? 'pagado' : 'fallido';
    payment.verifiedBy = actor.email;
    payment.updatedAt = now;

    const order = db.orders.find((o) => o.id === payment.orderId);
    if (order) {
      order.status = decision === 'approve' ? 'pagada' : 'cancelada';
      order.updatedAt = now;
    }

    appendAuditLog(db, {
      actor: actor.email,
      role: actor.role,
      action:
        decision === 'approve'
          ? 'erp.payment.transfer_approved'
          : 'erp.payment.transfer_rejected',
      entity: 'payment',
      entityId: payment.id,
      outcome: 'success',
      detail: `Ref ${payment.reference} · USD ${payment.amountUsd.toFixed(2)}`,
    });
    return payment;
  });

  if (!updated) return NextResponse.json({ error: 'Pago no encontrado.' }, { status: 404 });
  return NextResponse.json({ ok: true, payment: updated });
}

export async function patchOperationalStatus(
  actor: SessionActor,
  resource: 'project_status' | 'task_status' | 'quote_status',
  id: string,
  rawStatus: string
) {
  const now = new Date().toISOString();

  if (resource === 'project_status') {
    if (!VALID_PROJECT_STATUSES.has(rawStatus as ProjectStatus)) {
      return NextResponse.json({ error: 'Estado de proyecto no válido.' }, { status: 400 });
    }
    const updated = await mutateDatabase((db) => {
      const prj = db.projects.find((p) => p.id === id);
      if (!prj) return null;
      prj.status = rawStatus as ProjectStatus;
      prj.updatedAt = now;
      appendAuditLog(db, {
        actor: actor.email,
        role: actor.role,
        action: 'erp.project.status_updated',
        entity: 'project',
        entityId: prj.id,
        outcome: 'success',
      });
      return prj;
    });
    if (!updated) return NextResponse.json({ error: 'Proyecto no encontrado.' }, { status: 404 });
    return NextResponse.json({ ok: true, project: updated });
  }

  if (resource === 'task_status') {
    if (!VALID_TASK_STATUSES.has(rawStatus as TaskStatus)) {
      return NextResponse.json({ error: 'Estado de tarea no válido.' }, { status: 400 });
    }
    const updated = await mutateDatabase((db) => {
      const task = db.tasks.find((t) => t.id === id);
      if (!task) return null;
      task.status = rawStatus as TaskStatus;
      appendAuditLog(db, {
        actor: actor.email,
        role: actor.role,
        action: 'erp.task.status_updated',
        entity: 'task',
        entityId: task.id,
        outcome: 'success',
      });
      return task;
    });
    if (!updated) return NextResponse.json({ error: 'Tarea no encontrada.' }, { status: 404 });
    return NextResponse.json({ ok: true, task: updated });
  }

  if (!VALID_QUOTE_STATUSES.has(rawStatus as QuoteStatus)) {
    return NextResponse.json({ error: 'Estado de cotización no válido.' }, { status: 400 });
  }
  const updated = await mutateDatabase((db) => {
    const quote = db.quotes.find((q) => q.id === id);
    if (!quote) return null;
    quote.status = rawStatus as QuoteStatus;
    quote.updatedAt = now;
    appendAuditLog(db, {
      actor: actor.email,
      role: actor.role,
      action: 'erp.quote.status_updated',
      entity: 'quote',
      entityId: quote.id,
      outcome: 'success',
    });
    return quote;
  });
  if (!updated) return NextResponse.json({ error: 'Cotización no encontrada.' }, { status: 404 });
  return NextResponse.json({ ok: true, quote: updated });
}
