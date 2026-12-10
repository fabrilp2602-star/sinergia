'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export const GTM_ID = 'GTM-538C29RD';
export const GA_MEASUREMENT_ID = 'G-NF720G6B0D';
const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;
const CONSENT_KEY = 'sinergia-consent';
const CONSENT_EVENT = 'sinergia-consent-change';

function loadAnalytics() {
  if (document.getElementById('sinergia-gtag')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || ((...args: unknown[]) => window.dataLayer?.push(args));
  window.gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied',
  });
  window.gtag('consent', 'update', {
    ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted',
  });
  window.gtag('js', new Date());
  // Page views are sent explicitly by the route tracker below, including App Router transitions.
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

export function GoogleTagManager() {
  const pathname = usePathname() ?? '/';
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    const activateIfAllowed = () => {
      try {
        if (window.localStorage.getItem(CONSENT_KEY) !== 'granted') return;

        loadAnalytics();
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
      } catch {
        // Si el almacenamiento está bloqueado, no cargamos rastreadores opcionales.
      }
    };
    activateIfAllowed();
    window.addEventListener(CONSENT_EVENT, activateIfAllowed);
    return () => window.removeEventListener(CONSENT_EVENT, activateIfAllowed);
  }, [pathname]);

  return null;
}
