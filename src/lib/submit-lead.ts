import type { ContactFormErrors, ContactFormValues } from '@/types/forms';
import { getMetaCookies, newEventId, trackEvent } from '@/lib/analytics';

export interface LeadSubmitResponse {
  ok?: boolean;
  leadId?: string;
  submittedAt?: string;
  interestLabel?: string;
  aiStatus?: 'completed' | 'not_configured' | 'error';
  aiReply?: string | null;
  whatsappHandoff?: string;
  error?: string;
  errors?: ContactFormErrors;
}

/** Envía un lead a /api/contact y, solo si se registra, dispara la conversión. */
export async function submitLead(
  values: ContactFormValues,
  source: 'contacto' | 'inicio' | 'oferta'
): Promise<{ ok: boolean; status: number; data: LeadSubmitResponse }> {
  const eventId = newEventId('lead');
  let marketingConsent = false;
  try {
    marketingConsent = window.localStorage.getItem('sinergia-consent') === 'granted';
  } catch {
    // Si el navegador bloquea almacenamiento, se mantiene el envío sin marketing opcional.
  }
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...values,
      source,
      marketingConsent,
      eventId,
      eventSourceUrl: window.location.href,
      ...getMetaCookies(),
    }),
  });
  const data = (await res.json().catch(() => ({}))) as LeadSubmitResponse;
  const ok = res.ok && Boolean(data.ok);
  if (ok) {
    trackEvent(
      'generate_lead',
      { form_id: source, interest: values.interest, budget: values.budgetRange || 'sin_definir' },
      { meta: 'Lead', eventId }
    );
  }
  return { ok, status: res.status, data };
}
