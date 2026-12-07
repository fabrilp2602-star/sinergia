'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

function pushEvent(event: string, details: Record<string, unknown> = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...details });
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
        pushEvent('payment_intent', { link_url: href });
      }
    };

    const handleSubmit = (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement | null;
      if (!form) return;
      pushEvent('form_submit', {
        form_id: form.id || form.getAttribute('name') || 'formulario',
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
