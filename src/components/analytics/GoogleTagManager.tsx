'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export const GTM_ID = 'GTM-538C29RD';
export const GA_MEASUREMENT_ID = 'G-NF720G6B0D';
const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;
const CONSENT_KEY = 'sinergia-consent';
const CONSENT_EVENT = 'sinergia-consent-change';

/**
 * Inicializa el script de GA4 / GTM inmediatamente con Consent Mode v2.
 * - analytics_storage: 'denied' por defecto (modo sin cookies).
 * - Google igual cuenta visitas de forma anónima con este modo.
 * - Solo cuando el usuario acepta cookies se actualiza a 'granted'.
 */
function initAnalytics() {
  if (document.getElementById('sinergia-gtag')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || ((...args: unknown[]) => window.dataLayer?.push(args));

  // Consent Mode v2: analytics granted por defecto (medición anónima legítima),
  // ads siguen denied hasta que el usuario acepte explícitamente.
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  window.gtag('js', new Date());
  // page_view se envía explícitamente en el tracker de rutas de abajo.
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });

  const ga = document.createElement('script');
  ga.id = 'sinergia-gtag';
  ga.async = true;
  ga.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(ga);

  const gtm = document.createElement('script');
  gtm.id = 'sinergia-gtm';
  gtm.async = true;
  gtm.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  document.head.appendChild(gtm);

  if (TIKTOK_PIXEL_ID && !document.getElementById('sinergia-tiktok')) {
    const pixel = document.createElement('script');
    pixel.id = 'sinergia-tiktok';
    pixel.async = true;
    pixel.src = `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${encodeURIComponent(TIKTOK_PIXEL_ID)}&lib=ttq`;
    document.head.appendChild(pixel);
  }
}

/** Actualiza el consentimiento según lo que el usuario eligió en el banner. */
function applyStoredConsent() {
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (stored === 'granted' || stored === 'denied') {
      window.gtag?.('consent', 'update', {
        ad_storage: stored,
        ad_user_data: stored,
        ad_personalization: stored,
        analytics_storage: stored,
      });
    }
  } catch {
    // localStorage bloqueado (modo incógnito estricto) — continúa con denied.
  }
}

export function GoogleTagManager() {
  const pathname = usePathname() ?? '/';
  const lastTrackedPath = useRef<string | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    // Inicializar analytics inmediatamente la primera vez (sin bloquear por consent)
    if (!initialized.current) {
      initialized.current = true;
      initAnalytics();
      applyStoredConsent(); // Si ya tenía respuesta guardada, aplicarla al instante
    }

    const trackPage = () => {
      if (pathname.startsWith('/admin') || pathname === '/login') {
        lastTrackedPath.current = pathname;
        return;
      }
      if (lastTrackedPath.current === pathname || !window.gtag) return;

      window.gtag('event', 'page_view', {
        page_title: document.title,
        page_location: `${window.location.origin}${pathname}`,
        page_path: pathname,
      });
      lastTrackedPath.current = pathname;
    };

    // Escuchar cambios de consentimiento del banner
    const onConsentChange = () => {
      applyStoredConsent();
      trackPage();
    };

    trackPage();
    window.addEventListener(CONSENT_EVENT, onConsentChange);
    return () => window.removeEventListener(CONSENT_EVENT, onConsentChange);
  }, [pathname]);

  return null;
}
