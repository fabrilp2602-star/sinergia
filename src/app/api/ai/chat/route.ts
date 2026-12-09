import { NextResponse } from 'next/server';
import {
  GeminiConfigError,
  generateSupportReply,
  type ChatHistoryTurn,
} from '@/server/ai/gemini-client';
import { appendAuditLog, generateId, mutateDatabase } from '@/server/db/store';
import { checkRateLimit, getClientIp } from '@/server/security/rate-limit';
import type { ConversationRecord, LeadRecord } from '@/types/platform';

interface ChatRequestPayload {
  conversationId?: string;
  message?: string;
  history?: ChatHistoryTurn[];
  visitorName?: string;
  visitorContact?: string;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit('ai_chat', ip, 20, 5 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Demasiados mensajes en pocos minutos. Espera un momento antes de continuar.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  let body: ChatRequestPayload;
  try {
    body = (await request.json()) as ChatRequestPayload;
  } catch {
    return NextResponse.json({ error: 'Solicitud JSON inválida.' }, { status: 400 });
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (message.length < 2 || message.length > 1200) {
    return NextResponse.json(
      { error: 'Escribe un mensaje de entre 2 y 1200 caracteres.' },
      { status: 400 }
    );
  }

  const safeHistory: ChatHistoryTurn[] = Array.isArray(body.history)
    ? body.history
        .filter(
          (item): item is ChatHistoryTurn =>
            (item?.role === 'user' || item?.role === 'assistant') &&
            typeof item?.text === 'string' &&
            item.text.trim().length > 0
        )
        .slice(-10)
        .map((item) => ({ role: item.role, text: item.text.slice(0, 800) }))
    : [];

  let reply: string;
  try {
    reply = await generateSupportReply(message, safeHistory, 'chatbot_ia');
  } catch (err) {
    if (err instanceof GeminiConfigError) {
      return NextResponse.json(
        {
          error:
            'El asistente de IA está temporalmente fuera de servicio. Tu consulta puede continuar por el formulario de contacto.',
          code: 'GEMINI_NOT_CONFIGURED',
        },
        { status: 503 }
      );
    }
    const rawMsg = err instanceof Error ? err.message : '';
    if (rawMsg.includes('403') || rawMsg.includes('API_KEY_INVALID')) {
      return NextResponse.json(
        { error: 'El asistente de IA está temporalmente fuera de servicio. Intenta nuevamente más tarde.' },
        { status: 502 }
      );
    }
    if (rawMsg.includes('429') || rawMsg.includes('RESOURCE_EXHAUSTED')) {
      return NextResponse.json(
        { error: 'Se alcanzó el límite de cuota de Gemini. Intenta nuevamente más tarde.' },
        { status: 429 }
      );
    }
    return NextResponse.json(
      { error: 'No fue posible obtener respuesta del asistente de IA en este momento.' },
      { status: 502 }
    );
  }

  const now = new Date().toISOString();
  const convId =
    typeof body.conversationId === 'string' && /^conv_[a-zA-Z0-9_-]{6,32}$/.test(body.conversationId)
      ? body.conversationId
      : generateId('conv');

  const visitorName =
    typeof body.visitorName === 'string' ? body.visitorName.trim().slice(0, 80) : '';
  const visitorContact =
    typeof body.visitorContact === 'string' ? body.visitorContact.trim().slice(0, 100) : '';

  let linkedLeadId: string | undefined;

  await mutateDatabase((db) => {
    let conv: ConversationRecord | undefined = db.conversations.find((c) => c.id === convId);
    if (!conv) {
      conv = {
        id: convId,
        channel: 'chatbot_ia',
        participantLabel: visitorName || 'Visitante web',
        messages: [],
        updatedAt: now,
      };
      db.conversations.unshift(conv);
    }

    if (visitorName) {
      conv.participantLabel = visitorName;
    }

    conv.messages.push(
      { id: generateId('msg'), role: 'user', text: message, at: now },
      { id: generateId('msg'), role: 'assistant', text: reply, at: now }
    );
    conv.messages = conv.messages.slice(-40);
    conv.updatedAt = now;

    if (visitorContact && !conv.linkedLeadId) {
      const leadId = generateId('lead');
      const lead: LeadRecord = {
        id: leadId,
        name: visitorName || 'Contacto desde Chatbot IA',
        organization: '',
        contact: visitorContact,
        channel: 'chatbot_ia',
        interest: 'Consulta vía Chatbot IA',
        budgetRange: 'Por definir',
        summary: message,
        stage: 'nuevo',
        priority: 'media',
        assignee: 'Sin asignar',
        nextAction: 'Revisar conversación del chatbot y dar seguimiento.',
        consentRecorded: true,
        createdAt: now,
        updatedAt: now,
        activities: [
          {
            id: generateId('act'),
            at: now,
            actor: 'chatbot_ia',
            type: 'created',
            summary: 'Lead capturado automáticamente desde conversación con asistente IA.',
          },
        ],
      };
      db.leads.unshift(lead);
      conv.linkedLeadId = leadId;
      linkedLeadId = leadId;

      appendAuditLog(db, {
        actor: 'chatbot_ia',
        role: 'public',
        action: 'crm.lead.captured_from_chat',
        entity: 'lead',
        entityId: leadId,
        outcome: 'success',
      });
    } else {
      linkedLeadId = conv.linkedLeadId;
    }
  });

  return NextResponse.json({
    ok: true,
    conversationId: convId,
    reply,
    linkedLeadId,
  });
}
