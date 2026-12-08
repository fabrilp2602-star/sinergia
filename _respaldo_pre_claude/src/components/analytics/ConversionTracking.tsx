'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (event: string, details?: Record<string, unknown>) => void };
  }
}

function pushEvent(event: string, details: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...details });
  window.gtag?.('event', event, details);
  window.fbq?.('trackCustom', event, details);
  window.ttq?.track?.(event, details);
}

export function ConversionTracking() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest('a');
      if (!link) return;
      const href = link.getAttribute('href') || '';

      if (href.startsWith('https://wa.me/')) {
        pushEvent('contact_whatsapp', { link_url: href });
      } else if (href.startsWith('tel:')) {
        pushEvent('contact_call', { link_url: href });
      } else if (href.startsWith('/contacto')) {
        pushEvent('contact_form_start', { link_url: href });
      } else if (href.startsWith('/pagos')) {
        pushEvent('begin_checkout', { link_url: href });
      }
    };

    const handleSubmit = (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement | null;
      if (!form) return;
      pushEvent('generate_lead', {
        form_id: form.id || form.getAttribute('name') || 'formulario',
        method: 'formulario_web',
      });
    };

    document.addEventListener('click', handleClick, true);
    document.addEventListener('submit', handleSubmit, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('submit', handleSubmit, true);
    };
  }, []);

  return null;
}
