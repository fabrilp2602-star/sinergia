import { NextResponse } from 'next/server';
import {
  createMediaRecord,
  createProjectRecord,
  createQuoteRecord,
  createTaskRecord,
  patchLeadRecord,
  patchOperationalStatus,
  patchPaymentVerify,
  runWhatsAppAiTest,
} from '@/server/crm/handlers';
import { hasAiConfiguration } from '@/server/ai/gemini-client';
import { readDatabase } from '@/server/db/store';
import { getPaymentGatewaysStatus } from '@/server/payments/providers';
import { requireAdminAuth } from '@/server/security/auth';
import { ROLE_PERMISSIONS } from '@/server/security/permissions';

export async function GET(request: Request) {
  const auth = requireAdminAuth(request, 'crm.leads.read');
  if (!auth.ok) return auth.response;

  const db = readDatabase();
  const verifiedRevenueUsd = db.payments
    .filter((p) => p.status === 'pagado')
    .reduce((sum, p) => sum + p.amountUsd, 0);
  const pendingVerificationUsd = db.payments
    .filter((p) => p.status === 'pendiente_verificacion')
    .reduce((sum, p) => sum + p.amountUsd, 0);

  return NextResponse.json({
    ok: true,
    actor: auth.actor,
    metrics: {
      totalLeads: db.leads.length,
      totalClients: db.clients.length,
      activeProjects: db.projects.filter(
        (p) => p.status !== 'entregado' && p.status !== 'cancelado'
      ).length,
      openTasks: db.tasks.filter((t) => t.status !== 'completada').length,
      totalQuotes: db.quotes.length,
      verifiedRevenueUsd: Number(verifiedRevenueUsd.toFixed(2)),
      pendingVerificationUsd: Number(pendingVerificationUsd.toFixed(2)),
      totalConversations: db.conversations.length,
    },
    leads: db.leads,
    clients: db.clients,
    projects: db.projects,
    tasks: db.tasks,
    quotes: db.quotes,
    orders: db.orders,
    payments: db.payments,
    conversations: db.conversations,
    mediaAssets: db.mediaAssets,
    auditLogs: db.auditLogs.slice(0, 80),
    integrations: {
      aiConfigured: hasAiConfiguration(),
      whatsappConfigured: Boolean(
        process.env.WHATSAPP_VERIFY_TOKEN?.trim() &&
          process.env.WHATSAPP_APP_SECRET?.trim() &&
          process.env.WHATSAPP_ACCESS_TOKEN?.trim() &&
          process.env.WHATSAPP_PHONE_NUMBER_ID?.trim()
      ),
      gateways: getPaymentGatewaysStatus(),
    },
    roleMatrix: ROLE_PERMISSIONS,
  });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Solicitud JSON inválida.' }, { status: 400 });
  }

  const resource = String(body.resource ?? '');

  if (resource === 'project') {
    const auth = requireAdminAuth(request, 'projects.manage');
    return auth.ok ? createProjectRecord(auth.actor, body) : auth.response;
  }
  if (resource === 'task') {
    const auth = requireAdminAuth(request, 'projects.manage');
    return auth.ok ? createTaskRecord(auth.actor, body) : auth.response;
  }
  if (resource === 'quote') {
    const auth = requireAdminAuth(request, 'quotes.create');
    return auth.ok ? createQuoteRecord(auth.actor, body) : auth.response;
  }
  if (resource === 'media') {
    const auth = requireAdminAuth(request, 'content.publish');
    return auth.ok ? createMediaRecord(auth.actor, body) : auth.response;
  }
  if (resource === 'whatsapp_test') {
    const auth = requireAdminAuth(request, 'crm.leads.update');
    return auth.ok ? runWhatsAppAiTest(auth.actor, body) : auth.response;
  }

  return NextResponse.json({ error: 'Recurso no soportado.' }, { status: 400 });
}

export async function PATCH(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Solicitud JSON inválida.' }, { status: 400 });
  }

  const resource = String(body.resource ?? '');
  const id = String(body.id ?? '');

  if (resource === 'lead') {
    const auth = requireAdminAuth(request, 'crm.leads.update');
    return auth.ok ? patchLeadRecord(auth.actor, id, body) : auth.response;
  }
  if (resource === 'payment_verify') {
    const auth = requireAdminAuth(request, 'payments.verify');
    return auth.ok ? patchPaymentVerify(auth.actor, id, body) : auth.response;
  }
  if (resource === 'project_status' || resource === 'task_status') {
    const auth = requireAdminAuth(request, 'projects.manage');
    return auth.ok
      ? patchOperationalStatus(auth.actor, resource, id, String(body.status ?? ''))
      : auth.response;
  }
  if (resource === 'quote_status') {
    const auth = requireAdminAuth(request, 'quotes.create');
    return auth.ok
      ? patchOperationalStatus(auth.actor, resource, id, String(body.status ?? ''))
      : auth.response;
  }

  return NextResponse.json({ error: 'Acción no soportada.' }, { status: 400 });
}
