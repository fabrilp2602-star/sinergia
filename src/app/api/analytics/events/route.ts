import { NextResponse } from 'next/server';
import { appendAuditLog, generateId, mutateDatabase } from '@/server/db/store';
import { checkRateLimit, getClientIp } from '@/server/security/rate-limit';

const ALLOWED_EVENTS = new Set([
  'contact_whatsapp',
  'contact_call',
  'contact_form_start',
  'begin_checkout',
]);

function safeLabel(value: unknown, maxLength: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const normalized = value.replace(/[<>\r\n]/g, '').trim().slice(0, maxLength);
  return normalized || undefined;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rateLimit = checkRateLimit('analytics-event', ip, 30, 60_000);
  if (!rateLimit.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const event = safeLabel(body.event, 40);
  if (!event || !ALLOWED_EVENTS.has(event)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const page = safeLabel(body.page, 120);
  const placement = safeLabel(body.placement, 60);
  try {
    await mutateDatabase((db) => {
      appendAuditLog(db, {
        actor: 'web_analytics',
        role: 'public_consent',
        action: `contact.${event}`,
        entity: 'contact_event',
        entityId: generateId('click'),
        outcome: 'success',
        detail: [page && `page=${page}`, placement && `placement=${placement}`]
          .filter(Boolean)
          .join(' · '),
      });
    });
    return NextResponse.json({ ok: true }, { status: 202 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
