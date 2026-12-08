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
          role="dialog"
          aria-live="polite"
          aria-label="Preferencias de cookies"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 bottom-24 z-[60] mx-auto max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 p-4 shadow-2xl shadow-black/30 backdrop-blur md:bottom-28 md:left-auto md:right-6 md:mx-0 md:max-w-sm"
        >
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            Usamos cookies para medir visitas y mejorar nuestros anuncios. Puedes aceptarlas o rechazarlas; el sitio funciona igual.{' '}
            <Link href="/privacidad" className="underline hover:text-[var(--text-primary)]">Más información</Link>
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => decide('granted')}
              className="min-h-11 flex-1 rounded-full bg-[var(--accent-tech)] px-4 text-sm font-semibold text-[#04121a] transition-opacity hover:opacity-90"
            >
              Aceptar
            </button>
            <button
              type="button"
              onClick={() => decide('denied')}
              className="min-h-11 flex-1 rounded-full border border-[var(--border-subtle)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-canvas)]"
            >
              Rechazar
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
