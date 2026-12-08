import { NextResponse } from 'next/server';
import { brandContent } from '@/content/brand';
import { isBotHoneypotTriggered, validateContactForm } from '@/lib/validation';
import { GeminiConfigError, qualifyLeadWithAI } from '@/server/ai/gemini-client';
import { appendAuditLog, generateId, mutateDatabase } from '@/server/db/store';
import { checkRateLimit, getClientIp } from '@/server/security/rate-limit';
import { forwardLead } from '@/server/leads/forward';
import { siteConfig } from '@/lib/site-config';
import type { ContactFormValues } from '@/types/forms';
import type { LeadRecord } from '@/types/platform';

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit('contact', ip, 10, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Has enviado varias consultas seguidas. Intenta nuevamente en unos minutos.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  let body: Partial<ContactFormValues> & {
    eventId?: unknown;
    eventSourceUrl?: unknown;
    fbp?: unknown;
    fbc?: unknown;
    source?: unknown;
    marketingConsent?: unknown;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Formato de solicitud inválido.' }, { status: 400 });
  }

  const values: ContactFormValues = {
    name: typeof body.name === 'string' ? body.name.trim() : '',
    organization: typeof body.organization === 'string' ? body.organization.trim() : '',
    contact: typeof body.contact === 'string' ? body.contact.trim() : '',
    interest: typeof body.interest === 'string' ? body.interest.trim() : '',
    budgetRange: typeof body.budgetRange === 'string' ? body.budgetRange.trim() : '',
    challenge: typeof body.challenge === 'string' ? body.challenge.trim() : '',
    consent: Boolean(body.consent),
    website: typeof body.website === 'string' ? body.website : '',
  };

  if (isBotHoneypotTriggered(values)) {
    return NextResponse.json({ ok: true, ignored: true }, { status: 200 });
  }

  const errors = validateContactForm(values);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: 'Revisa los campos obligatorios.', errors }, { status: 400 });
  }

  const interestEntry = brandContent.contactOptions.interests.find(
    (item) => item.value === values.interest
  );
  const interestLabel = interestEntry?.label ?? 'Consulta tecnológica';

  let aiReply: string | null = null;
  let aiStatus: 'completed' | 'not_configured' | 'error' = 'not_configured';
  let priority: 'alta' | 'media' | 'baja' = 'media';
  let nextAction = 'Revisar solicitud y responder con propuesta de alcance.';
  let aiAssessment: string | undefined;

  try {
    const triage = await qualifyLeadWithAI({
      name: values.name,
      organization: values.organization,
      interest: interestLabel,
      budgetRange: values.budgetRange,
      challenge: values.challenge,
    });
    aiReply = triage.customerReply;
    priority = triage.priority;
    nextAction = triage.nextAction;
    aiAssessment = `${triage.recommendedService} — ${triage.internalSummary}`;
    aiStatus = 'completed';
  } catch (err) {
    if (err instanceof GeminiConfigError) {
      aiStatus = 'not_configured';
    } else {
      aiStatus = 'error';
    }
  }

  const now = new Date().toISOString();
  const leadId = generateId('lead');
  const source = typeof body.source === 'string' && body.source.length < 40 ? body.source : 'contacto';
  const safeString = (value: unknown, max: number) =>
    typeof value === 'string' && value.length <= max ? value : undefined;

  // En Vercel el archivo de /tmp no sobrevive entre invocaciones; no lo contamos
  // como guardado ni confirmamos el formulario si no hay un webhook duradero.
  let stored = !process.env.VERCEL;
  try {
    if (stored) mutateDatabase((db) => {
      const newLead: LeadRecord = {
        id: leadId,
        name: values.name,
        organization: values.organization,
        contact: values.contact,
        channel: 'formulario_web',
        interest: interestLabel,
        budgetRange: values.budgetRange || 'Por definir',
        summary: values.challenge,
        stage: 'nuevo',
        priority,
        assignee: 'Sin asignar',
        nextAction,
        aiAssessment,
        consentRecorded: values.consent,
        createdAt: now,
        updatedAt: now,
        activities: [
          {
            id: generateId('act'),
            at: now,
            actor: 'formulario_web',
            type: 'created',
            summary: `Lead ingresado desde /contacto (${interestLabel}).`,
          },
          ...(aiAssessment
            ? [
                {
                  id: generateId('act'),
                  at: now,
                  actor: 'gemini_ia',
                  type: 'ai_triage' as const,
                  summary: `Clasificación IA (${priority}): ${aiAssessment}`,
                },
              ]
            : []),
        ],
      };

      db.leads.unshift(newLead);
      appendAuditLog(db, {
        actor: 'public_contact_form',
        role: 'public',
        action: 'crm.lead.created',
        entity: 'lead',
        entityId: leadId,
        outcome: 'success',
        detail: `Canal formulario_web · Área ${interestLabel}`,
      });
    });
  } catch {
    stored = false;
  }

  const forwarded = await forwardLead(
    {
      id: leadId,
      name: values.name,
      organization: values.organization,
      contact: values.contact,
      interest: interestLabel,
      budgetRange: values.budgetRange || 'Por definir',
      summary: values.challenge,
      source,
      createdAt: now,
    },
    {
      marketingConsent: body.marketingConsent === true,
      eventId: safeString(body.eventId, 80),
      eventSourceUrl: safeString(body.eventSourceUrl, 300),
      fbp: safeString(body.fbp, 200),
      fbc: safeString(body.fbc, 300),
      clientIp: ip !== 'unknown' && ip !== 'local' ? ip : undefined,
      userAgent: request.headers.get('user-agent') ?? undefined,
    }
  );

  const handoffText = `Hola SinergIA Tech, soy ${values.name}. Acabo de enviar el formulario (ref ${leadId}) sobre: ${interestLabel}.`;
  const whatsappNumber = siteConfig.contactChannels.whatsapp.match(/wa\.me\/(\d+)/)?.[1] ?? '593958839655';
  const whatsappHandoff = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(handoffText)}`;

  if (!stored && forwarded.webhook !== 'sent') {
    console.error('[contact] Lead sin destino duradero', { leadId, forwarded });
    return NextResponse.json(
      {
        error: 'No pudimos guardar tu solicitud. Escríbenos por WhatsApp para que no se pierda.',
        whatsappHandoff,
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      leadId,
      submittedAt: now,
      interestLabel,
      aiStatus,
      aiReply,
      whatsappHandoff,
    },
    { status: 201 }
  );
}
