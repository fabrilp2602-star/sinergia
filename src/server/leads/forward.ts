import crypto from 'node:crypto';

/**
 * Reenvío de leads a destinos duraderos.
 * El almacenamiento local (.data) no persiste en Vercel, por eso cada lead
 * se envía además a un webhook (CRM, n8n, Google Sheets) y a Meta Conversions API.
 * Todas las variables son opcionales: si faltan, el destino se omite sin error.
 */

export interface ForwardableLead {
  id: string;
  name: string;
  organization: string;
  contact: string;
  interest: string;
  budgetRange: string;
  summary: string;
  source: string;
  createdAt: string;
}

export interface LeadRequestContext {
  marketingConsent?: boolean;
  eventId?: string;
  eventSourceUrl?: string;
  clientIp?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
}

export interface ForwardResult {
  webhook: 'sent' | 'skipped' | 'error';
  metaCapi: 'sent' | 'skipped' | 'error';
}

const TIMEOUT_MS = 4000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sha256(value: string): string {
  return crypto.createHash('sha256').update(value.trim().toLowerCase()).digest('hex');
}

async function postJson(url: string, body: unknown, headers: Record<string, string> = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    return res.ok;
  } finally {
    clearTimeout(timer);
  }
}

async function sendToWebhook(lead: ForwardableLead): Promise<ForwardResult['webhook']> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return 'skipped';
  try {
    const secret = process.env.LEAD_WEBHOOK_SECRET;
    const ok = await postJson(url, { type: 'lead.created', brand: 'SinergIA Tech', lead }, secret ? { 'X-Webhook-Secret': secret } : {});
    return ok ? 'sent' : 'error';
  } catch {
    return 'error';
  }
}

async function sendToMetaCapi(
  lead: ForwardableLead,
  context: LeadRequestContext
): Promise<ForwardResult['metaCapi']> {
  if (!context.marketingConsent) return 'skipped';
  const pixelId = process.env.META_PIXEL_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (!pixelId || !token) return 'skipped';

  const contact = lead.contact.trim();
  const userData: Record<string, unknown> = {
    external_id: [sha256(lead.id)],
    fn: [sha256(lead.name.split(' ')[0] ?? lead.name)],
    country: [sha256('ec')],
  };
  if (EMAIL_PATTERN.test(contact)) {
    userData.em = [sha256(contact)];
  } else {
    const digits = contact.replace(/\D/g, '');
    if (digits.length >= 7) {
      const normalized = digits.startsWith('0') ? `593${digits.slice(1)}` : digits;
      userData.ph = [sha256(normalized)];
    }
  }
  if (context.clientIp) userData.client_ip_address = context.clientIp;
  if (context.userAgent) userData.client_user_agent = context.userAgent;
  if (context.fbp) userData.fbp = context.fbp;
  if (context.fbc) userData.fbc = context.fbc;

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: 'Lead',
        event_time: Math.floor(Date.now() / 1000),
        event_id: context.eventId || lead.id,
        action_source: 'website',
        event_source_url: context.eventSourceUrl || 'https://sinergia.ing/contacto',
        user_data: userData,
        custom_data: {
          content_name: lead.interest,
          content_category: lead.source,
          lead_budget: lead.budgetRange,
        },
      },
    ],
  };
  if (process.env.META_TEST_EVENT_CODE) {
    payload.test_event_code = process.env.META_TEST_EVENT_CODE;
  }

  try {
    const version = process.env.META_GRAPH_VERSION || 'v21.0';
    const ok = await postJson(
      `https://graph.facebook.com/${version}/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(token)}`,
      payload
    );
    return ok ? 'sent' : 'error';
  } catch {
    return 'error';
  }
}

export async function forwardLead(
  lead: ForwardableLead,
  context: LeadRequestContext
): Promise<ForwardResult> {
  const [webhook, metaCapi] = await Promise.all([
    sendToWebhook(lead),
    sendToMetaCapi(lead, context),
  ]);
  return { webhook, metaCapi };
}
