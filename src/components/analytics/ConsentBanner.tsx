'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const STORAGE_KEY = 'sinergia-consent';
type ConsentValue = 'granted' | 'denied';

function readConsent(): ConsentValue | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

function saveConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Navegación privada: la decisión vale solo para esta visita.
  }
}

/** Carga Meta Pixel una sola vez, solo después del consentimiento. */
function loadMetaPixel(pixelId: string) {
  if (window.fbq) return;
  const queue: unknown[][] = [];
  const fbq = (...args: unknown[]) => {
    const loaded = (window.fbq as unknown as { callMethod?: (...a: unknown[]) => void }).callMethod;
    if (loaded) loaded(...args);
    else queue.push(args);
  };
  Object.assign(fbq, { queue, loaded: true, version: '2.0', push: fbq });
  window.fbq = fbq;
  (window as unknown as { _fbq?: unknown })._fbq = fbq;
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

function applyConsent(value: ConsentValue, pixelId?: string) {
  window.gtag?.('consent', 'update', {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  });
  if (value === 'granted' && pixelId) loadMetaPixel(pixelId);
  window.dispatchEvent(new Event('sinergia-consent-change'));
}

interface ConsentBannerProps {
  metaPixelId?: string;
}

/** Aviso de cookies (LOPDP): activa medición publicitaria solo si la persona acepta. */
export function ConsentBanner({ metaPixelId }: ConsentBannerProps) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith('/admin') || pathname === '/login') {
      setVisible(false);
      return;
    }
    const stored = readConsent();
    if (stored) {
      applyConsent(stored, metaPixelId);
    } else {
      const timer = window.setTimeout(() => setVisible(true), 1200);
      return () => window.clearTimeout(timer);
    }
  }, [metaPixelId, pathname]);

  const decide = (value: ConsentValue) => {
    saveConsent(value);
    applyConsent(value, metaPixelId);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          data-contact-zone="consent"
          aria-label="Preferencias de cookies"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-[60] border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[0_-12px_40px_rgba(0,0,0,0.18)]"
        >
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-2 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-8 md:py-3">
            <p className="max-w-3xl text-xs leading-snug text-[var(--text-secondary)] sm:text-sm">
              Usamos cookies opcionales para medir visitas y anuncios. Puedes rechazarlas; el sitio seguirá funcionando.{' '}
              <Link href="/privacidad" className="font-medium underline underline-offset-2 hover:text-[var(--text-primary)]">Privacidad</Link>
            </p>
            <div className="grid grid-cols-2 gap-2 md:w-auto md:min-w-[19rem]">
            <button
              type="button"
              onClick={() => decide('granted')}
              className="min-h-11 rounded-full bg-[var(--btn-primary-bg)] px-4 text-sm font-semibold text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)]"
            >
              Aceptar
            </button>
            <button
              type="button"
              onClick={() => decide('denied')}
              className="min-h-11 rounded-full border border-[var(--border-subtle)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-canvas)]"
            >
              Rechazar
            </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
