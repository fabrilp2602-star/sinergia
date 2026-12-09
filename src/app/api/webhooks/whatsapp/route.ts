import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { generateSupportReply } from '@/server/ai/gemini-client';
import { appendAuditLog, generateId, mutateDatabase } from '@/server/db/store';
import type { ConversationRecord, LeadRecord } from '@/types/platform';

function verifyMetaSignature(rawBody: string, signatureHeader: string | null): boolean {
  const appSecret = process.env.WHATSAPP_APP_SECRET?.trim();
  if (!appSecret || !signatureHeader || !signatureHeader.startsWith('sha256=')) {
    return false;
  }
  const expected =
    'sha256=' + crypto.createHmac('sha256', appSecret).update(rawBody).digest('hex');
  const a = Buffer.from(signatureHeader);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/**
 * Verificacion oficial de webhook Meta WhatsApp Business Cloud API
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token') ?? '';
  const challenge = searchParams.get('hub.challenge') ?? '';
  const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN?.trim() ?? '';

  if (!expectedToken || mode !== 'subscribe') {
    return NextResponse.json({ error: 'Webhook no verificado.' }, { status: 403 });
  }

  const a = Buffer.from(token);
  const b = Buffer.from(expectedToken);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return NextResponse.json({ error: 'Token de verificación inválido.' }, { status: 403 });
  }

  return new NextResponse(challenge, { status: 200 });
}

/**
 * Recepcion firmada de mensajes WhatsApp -> Gemini IA -> CRM/ERP
 */
export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get('x-hub-signature-256');

  if (!verifyMetaSignature(rawBody, signature)) {
    return NextResponse.json(
      { error: 'Firma X-Hub-Signature-256 inválida o WHATSAPP_APP_SECRET no configurado.' },
      { status: 401 }
    );
  }

  let payload: {
    entry?: Array<{
      changes?: Array<{
        value?: {
          contacts?: Array<{ profile?: { name?: string }; wa_id?: string }>;
          messages?: Array<{
            id?: string;
            from?: string;
            type?: string;
            text?: { body?: string };
          }>;
        };
      }>;
    }>;
  };

  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Payload inválido.' }, { status: 400 });
  }

  const change = payload.entry?.[0]?.changes?.[0]?.value;
  const incoming = change?.messages?.[0];
  if (!incoming || incoming.type !== 'text' || !incoming.text?.body || !incoming.from) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const phone = incoming.from.replace(/[^\d+]/g, '').slice(0, 24);
  const senderName = change?.contacts?.[0]?.profile?.name?.trim().slice(0, 80) || `WhatsApp ${phone}`;
  const textBody = incoming.text.body.trim().slice(0, 1200);
  const now = new Date().toISOString();

  let aiReply: string | null = null;
  try {
    aiReply = await generateSupportReply(textBody, [], 'whatsapp_ia');
  } catch {
    aiReply = null;
  }

  await mutateDatabase((db) => {
    let conv: ConversationRecord | undefined = db.conversations.find(
      (c) => c.channel === 'whatsapp_ia' && c.externalPhone === phone
    );

    if (!conv) {
      const leadId = generateId('lead');
      const lead: LeadRecord = {
        id: leadId,
        name: senderName,
        organization: '',
        contact: phone,
        channel: 'whatsapp_ia',
        interest: 'Consulta vía WhatsApp IA',
        budgetRange: 'Por definir',
        summary: textBody,
        stage: 'nuevo',
        priority: 'alta',
        assignee: 'Sin asignar',
        nextAction: 'Continuar atención desde CRM / WhatsApp.',
        consentRecorded: true,
        createdAt: now,
        updatedAt: now,
        activities: [
          {
            id: generateId('act'),
            at: now,
            actor: 'whatsapp_webhook',
            type: 'whatsapp',
            summary: `Mensaje inicial recibido por WhatsApp (${phone}).`,
          },
        ],
      };
      db.leads.unshift(lead);

      conv = {
        id: generateId('conv'),
        channel: 'whatsapp_ia',
        participantLabel: senderName,
        externalPhone: phone,
        linkedLeadId: leadId,
        messages: [],
        updatedAt: now,
      };
      db.conversations.unshift(conv);

      appendAuditLog(db, {
        actor: 'whatsapp_webhook',
        role: 'system',
        action: 'crm.whatsapp.lead_created',
        entity: 'lead',
        entityId: leadId,
        outcome: 'success',
      });
    }

    conv.messages.push({ id: generateId('msg'), role: 'user', text: textBody, at: now });
    if (aiReply) {
      conv.messages.push({ id: generateId('msg'), role: 'assistant', text: aiReply, at: now });
    }
    conv.messages = conv.messages.slice(-40);
    conv.updatedAt = now;
  });

  // Envio saliente real solo si existen credenciales configuradas en servidor
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (aiReply && accessToken && phoneNumberId) {
    await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: phone,
        type: 'text',
        text: { body: aiReply },
      }),
    }).catch(() => undefined);
  }

  return NextResponse.json({ ok: true, repliedWithAi: Boolean(aiReply) });
}
