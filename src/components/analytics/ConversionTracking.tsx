'use client';

import { useEffect } from 'react';
import { newEventId, trackEvent } from '@/lib/analytics';

/**
 * Escucha clics globales en enlaces de contacto y pago.
 * El evento de lead (generate_lead / Lead) lo emite cada formulario al confirmar el envío,
 * no al hacer submit, para no contar envíos con errores.
 */
export function ConversionTracking() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest('a');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const placement = link.getAttribute('data-placement') || undefined;

      if (href.startsWith('https://wa.me/')) {
        void recordCrmContactEvent('contact_whatsapp', placement);
        trackEvent('contact_whatsapp', { link_url: href, placement }, { meta: 'Contact', eventId: newEventId('wa') });
      } else if (href.startsWith('tel:')) {
        void recordCrmContactEvent('contact_call', placement);
        trackEvent('contact_call', { link_url: href, placement }, { meta: 'Contact', eventId: newEventId('tel') });
      } else if (href.startsWith('/contacto')) {
        void recordCrmContactEvent('contact_form_start', placement);
        trackEvent('contact_form_start', { link_url: href, placement });
      } else if (href.startsWith('/pagos')) {
        void recordCrmContactEvent('begin_checkout', placement);
        trackEvent('begin_checkout', { link_url: href }, { meta: 'InitiateCheckout' });
      }
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, []);

  return null;
}

type CrmContactEvent = 'contact_whatsapp' | 'contact_call' | 'contact_form_start' | 'begin_checkout';

function recordCrmContactEvent(event: CrmContactEvent, placement?: string) {
  try {
    if (window.localStorage.getItem('sinergia-consent') !== 'granted') return Promise.resolve();
  } catch {
    return Promise.resolve();
  }
  return fetch('/api/analytics/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, placement, page: window.location.pathname }),
    keepalive: true,
  }).catch(() => undefined);
}
