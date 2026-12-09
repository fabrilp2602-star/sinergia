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
import { getFirebaseFirestore } from '@/server/db/firebase-admin';
import { getPaymentGatewaysStatus } from '@/server/payments/providers';
import { requireAdminAuth } from '@/server/security/auth';
import { ROLE_PERMISSIONS } from '@/server/security/permissions';
import { TECH_ROLES_COLLECTION } from '@/server/security/firebase-auth';

export async function GET(request: Request) {
  const auth = await requireAdminAuth(request, 'crm.leads.read');
  if (!auth.ok) return auth.response;

  const db = await readDatabase();
  const customRoles = await getFirebaseFirestore().collection(TECH_ROLES_COLLECTION).get();
  const roleMatrix = {
    ...ROLE_PERMISSIONS,
    ...Object.fromEntries(customRoles.docs.map((doc) => [doc.id, doc.data().permissions ?? []])),
  };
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
    roleMatrix,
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
    const auth = await requireAdminAuth(request, 'projects.manage');
    return auth.ok ? await createProjectRecord(auth.actor, body) : auth.response;
  }
  if (resource === 'task') {
    const auth = await requireAdminAuth(request, 'projects.manage');
    return auth.ok ? await createTaskRecord(auth.actor, body) : auth.response;
  }
  if (resource === 'quote') {
    const auth = await requireAdminAuth(request, 'quotes.create');
    return auth.ok ? await createQuoteRecord(auth.actor, body) : auth.response;
  }
  if (resource === 'media') {
    const auth = await requireAdminAuth(request, 'content.publish');
    return auth.ok ? await createMediaRecord(auth.actor, body) : auth.response;
  }
  if (resource === 'whatsapp_test') {
    const auth = await requireAdminAuth(request, 'crm.leads.update');
    return auth.ok ? await runWhatsAppAiTest(auth.actor, body) : auth.response;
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
    const auth = await requireAdminAuth(request, 'crm.leads.update');
    return auth.ok ? await patchLeadRecord(auth.actor, id, body) : auth.response;
  }
  if (resource === 'payment_verify') {
    const auth = await requireAdminAuth(request, 'payments.verify');
    return auth.ok ? await patchPaymentVerify(auth.actor, id, body) : auth.response;
  }
  if (resource === 'project_status' || resource === 'task_status') {
    const auth = await requireAdminAuth(request, 'projects.manage');
    return auth.ok
      ? await patchOperationalStatus(auth.actor, resource, id, String(body.status ?? ''))
      : auth.response;
  }
  if (resource === 'quote_status') {
    const auth = await requireAdminAuth(request, 'quotes.create');
    return auth.ok
      ? await patchOperationalStatus(auth.actor, resource, id, String(body.status ?? ''))
      : auth.response;
  }

  return NextResponse.json({ error: 'Acción no soportada.' }, { status: 400 });
}
