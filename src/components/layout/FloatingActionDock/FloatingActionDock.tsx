'use client';

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Bot, MessageCircle } from 'lucide-react';
import { SinergiaChatbot } from '@/components/ai/SinergiaChatbot';
import { siteConfig } from '@/lib/site-config';
import { useSafeDock } from './useSafeDock';
import styles from './FloatingActionDock.module.css';

export function FloatingActionDock({ pathname }: { pathname: string }) {
  const dockRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const [requested, setRequested] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const { dock, panel } = useSafeDock(dockRef, panelRef, pathname);
  const open = requested && panel;

  const close = useCallback(() => {
    setRequested(false);
    launcherRef.current?.focus({ preventScroll: true });
  }, []);

  useLayoutEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLElement>('[data-chat-close]')?.focus({ preventScroll: true });
  }, [open]);

  useLayoutEffect(() => {
    if (!panel && requested) {
      setRequested(false);
      // If scrolling blocks the panel, keep keyboard focus within the visible page.
      if (panelRef.current?.contains(document.activeElement)) {
        const target = dock ? launcherRef.current : document.getElementById('contenido-principal');
        target?.focus({ preventScroll: true });
      }
    }
    if (panel || !dock) setShowHint(false);
  }, [dock, panel, requested]);

  const actionClass = 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] shadow-md md:h-12 md:w-12';

  return (
    <div
      ref={dockRef}
      className={styles.dock}
      data-dock-visible={dock}
      inert={!dock}
    >
      <div
        ref={panelRef}
        id="sinergia-chat-panel"
        className={styles.panel}
        data-panel-visible={open}
        inert={!open}
      >
        <SinergiaChatbot open={open} onClose={close} />
      </div>
      <div aria-label="Accesos de contacto" role="group" className="flex gap-2 md:flex-col">
        <a
          href={siteConfig.contactChannels.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir a SinergIA Tech por WhatsApp"
          className={`${actionClass} bg-[var(--bg-surface)] text-[var(--accent-cyan)] hover:bg-[var(--bg-surface-muted)]`}
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
        <button
          ref={launcherRef}
          type="button"
          aria-label="Asistente de inteligencia artificial"
          aria-expanded={open}
          aria-controls="sinergia-chat-panel"
          title={panel ? 'Asistente de IA' : 'Desplázate para abrir el asistente'}
          onClick={() => {
            if (open) close();
            else if (panel) setRequested(true);
            else setShowHint(true);
          }}
          className={`${actionClass} cursor-pointer bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]`}
        >
          <Bot className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <span className="sr-only" role="status">
        {showHint ? 'Desplázate a una zona libre para abrir el asistente.' : ''}
      </span>
    </div>
  );
}
