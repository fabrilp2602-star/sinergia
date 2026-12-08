/**
 * Utilidades de medición del lado del cliente (GA4, GTM, Meta Pixel, TikTok).
 * Cada evento estándar de Meta lleva un eventID para deduplicarlo con Conversions API.
 */

type MetaStandardEvent = 'Lead' | 'Contact' | 'InitiateCheckout' | 'ViewContent';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (event: string, details?: Record<string, unknown>) => void };
  }
}

export function newEventId(prefix = 'evt'): string {
  const random =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}_${random}`;
}

function readCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const match = document.cookie.split('; ').find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=')[1] ?? '') : undefined;
}

/** Cookies de Meta para mejorar la coincidencia del evento en Conversions API. */
export function getMetaCookies(): { fbp?: string; fbc?: string } {
  return { fbp: readCookie('_fbp'), fbc: readCookie('_fbc') };
}

export function trackEvent(
  event: string,
  details: Record<string, unknown> = {},
  options: { meta?: MetaStandardEvent; eventId?: string } = {}
) {
  if (typeof window === 'undefined') return;
  try {
    if (window.localStorage.getItem('sinergia-consent') !== 'granted') return;
  } catch {
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...details, ...(options.eventId ? { event_id: options.eventId } : {}) });
  window.gtag?.('event', event, details);
  if (window.fbq) {
    if (options.meta) {
      window.fbq('track', options.meta, details, options.eventId ? { eventID: options.eventId } : undefined);
    } else {
      window.fbq('trackCustom', event, details);
    }
  }
  window.ttq?.track?.(options.meta === 'Lead' ? 'SubmitForm' : event, details);
}
