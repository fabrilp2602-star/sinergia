'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Bot,
  Loader2,
  MessageCircle,
  Send,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/site-config';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_PROMPTS = [
  '¿Qué incluye la presencia digital desde USD 50?',
  '¿Cómo pago por transferencia al Banco Pichincha?',
  'Quiero automatizar procesos con IA en mi negocio',
];

/** Detecta si el viewport está solapando hero o footer para ocultar el widget */
function useContactZoneVisible() {
  const [inZone, setInZone] = useState(false);
  useEffect(() => {
    const zones = document.querySelectorAll('[data-contact-zone]');
    if (!zones.length) return;
    const observer = new IntersectionObserver(
      (entries) => setInZone(entries.some((e) => e.isIntersecting)),
      { threshold: 0.05 }
    );
    zones.forEach((z) => observer.observe(z));
    return () => observer.disconnect();
  }, []);
  return inZone;
}

interface SinergiaChatbotProps {
  open?: boolean;
  onOpenChange?: (nextOpen: boolean) => void;
}

export function SinergiaChatbot({
  open: controlledOpen,
  onOpenChange,
}: SinergiaChatbotProps = {}) {
  const pathname = usePathname();
  const inContactZone = useContactZoneVisible();
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(open) : next;
    if (onOpenChange) {
      onOpenChange(resolved);
    } else {
      setInternalOpen(resolved);
    }
  };
  const [conversationId, setConversationId] = useState<string | undefined>(undefined);
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      role: 'assistant',
      text: 'Hola, soy el asistente de SinergIA Tech. Puedo orientarte sobre sitios web desde USD 50, plataformas a medida, automatizaciones, IA aplicada o formas de pago en Ecuador e internacionales. ¿Qué proyecto tienes en mente?',
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLeadDrawer, setShowLeadDrawer] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [visitorContact, setVisitorContact] = useState('');
  const [linkedLeadId, setLinkedLeadId] = useState<string | null>(null);
  const [blocked, setBlocked] = useState(true);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const hero = document.querySelector<HTMLElement>('#contenido-principal section, #contenido-principal header');
      const footer = document.querySelector<HTMLElement>('footer[data-contact-zone]');
      const contactForm = document.querySelector<HTMLElement>('#formulario-contacto, #quick-lead-inicio');
      const headerBottom = document.querySelector<HTMLElement>('header')?.getBoundingClientRect().bottom ?? 0;
      const bottomNavTop = document.querySelector<HTMLElement>('nav[aria-label="Barra de navegación móvil"]')?.getBoundingClientRect().top ?? window.innerHeight;
      const visible = (element: HTMLElement | null) => {
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        // Ignore the part hidden behind fixed navigation and tiny edge intersections.
        const visibleHeight = Math.min(rect.bottom, bottomNavTop) - Math.max(rect.top, headerBottom);
        return visibleHeight > 32;
      };
      setBlocked(pathname === '/contacto' || visible(hero) || visible(footer) || visible(contactForm));
    };
    const scheduleUpdate = () => {
      window.requestAnimationFrame(() => window.requestAnimationFrame(update));
    };
    // Wait for browser hash restoration and fixed-header layout on first paint.
    scheduleUpdate();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', scheduleUpdate);
      window.removeEventListener('pageshow', scheduleUpdate);
    };
  }, [pathname]);

  useEffect(() => { if (blocked && open) setOpen(false); }, [blocked, open]);

  useEffect(() => {
    if (open && listRef.current && messages.length === 1) {
      listRef.current.scrollTop = 0;
    }
  }, [open, messages.length]);

  useEffect(() => {
    // Al abrir por primera vez, deja visible el saludo y las preguntas rápidas.
    // Desplaza al final solo cuando se agrega una respuesta al historial.
    if (open && messages.length > 1 && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open, sending]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || sending) return;

    setError(null);
    const nextHistory = messages.slice(-10);
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId,
          message: text,
          history: nextHistory,
          visitorName: visitorName.trim() || undefined,
          visitorContact: visitorContact.trim() || undefined,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        conversationId?: string;
        reply?: string;
        linkedLeadId?: string;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.reply) {
        setError(
          data.error ??
            'No fue posible obtener respuesta del asistente en este momento.'
        );
        return;
      }

      if (data.conversationId) setConversationId(data.conversationId);
      if (data.linkedLeadId) setLinkedLeadId(data.linkedLeadId);
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply! }]);
    } catch {
      setError('Error de conexión con el servidor de IA. Intenta nuevamente.');
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <div
      className={cn(
        'fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 hidden flex-col items-end md:flex md:right-6 md:bottom-6',
        'transition-opacity duration-300',
        (blocked || inContactZone) && 'pointer-events-none opacity-0'
      )}
    >
      {open && (
        <div
          role="dialog"
          aria-label="Asistente IA de SinergIA Tech"
          className="kowalski-popover origin-bottom-right fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-[70] flex min-h-0 w-[min(340px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl md:right-6 md:bottom-[5.5rem]"
          style={{
            height: 'min(390px, calc(100dvh - 13rem))',
            maxHeight: 'calc(100dvh - 13rem)',
          }}
        >
          {/* Cabecera */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-tech-soft)] text-[var(--accent-tech)]">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Asistente SinergIA Tech
                </p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Atención IA · Respuesta inmediata
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowLeadDrawer((v) => !v)}
                aria-label="Dejar mis datos para recibir seguimiento"
                title="Dejar mis datos para recibir seguimiento"
                className={cn(
                  'tactile-press inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs transition-colors cursor-pointer',
                  showLeadDrawer || linkedLeadId
                    ? 'border-[var(--accent-energy)] bg-[var(--accent-energy-soft)] text-[var(--accent-energy)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar asistente IA"
                className="tactile-press inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Captura opcional de datos para seguimiento */}
          {showLeadDrawer && (
            <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-3 text-xs">
              <p className="font-medium text-[var(--text-primary)]">
                {linkedLeadId
                  ? 'Tus datos quedaron registrados. Te contactaremos para dar seguimiento.'
                  : 'Deja tu nombre y correo/WhatsApp para recibir seguimiento:'}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Tu nombre"
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-tech)] focus:outline-none"
                />
                <input
                  type="text"
                  value={visitorContact}
                  onChange={(e) => setVisitorContact(e.target.value)}
                  placeholder="Correo o WhatsApp"
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-tech)] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Historial de mensajes */}
          <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((turn, index) => (
              <div
                key={`${turn.role}-${index}`}
                className={cn(
                  'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap',
                  turn.role === 'user'
                    ? 'ml-auto bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                )}
              >
                {turn.text}
              </div>
            ))}

            {sending && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-secondary)]">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent-tech)]" />
                <span>Generando respuesta...</span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-900 dark:text-amber-200"
              >
                {error}
                <a
                  href={siteConfig.contactChannels.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 font-semibold underline underline-offset-2"
                >
                  Continuar por WhatsApp
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            {messages.length === 1 && !sending && (
              <div className="space-y-1.5 pt-1">
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Preguntas rápidas:
                </p>
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="tactile-press block w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-left text-xs text-[var(--text-secondary)] hover:border-[var(--accent-tech)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Accesos directos + input */}
          <div className="shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.contactChannels.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-600 underline hover:text-emerald-500 dark:text-emerald-300"
                >
                  WhatsApp
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                </a>
                <Link
                  href="/pagos"
                  onClick={() => setOpen(false)}
                  className="hover:text-[var(--accent-tech)] underline"
                >
                  Ir a Pagos
                </Link>
                <Link
                  href="/contacto#formulario-contacto"
                  onClick={() => setOpen(false)}
                  className="hover:text-[var(--accent-tech)] underline"
                >
                  Formulario completo
                </Link>
              </div>
              <span className="inline-flex items-center gap-1 font-mono">
                <Sparkles className="h-3 w-3 text-[var(--accent-ai)]" aria-hidden="true" />
                <span>IA</span>
              </span>
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe tu consulta..."
                maxLength={1200}
                aria-label="Escribe tu consulta para el asistente IA"
                className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-tech)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || input.trim().length < 2}
                aria-label="Enviar mensaje"
                className="tactile-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)] disabled:opacity-45 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col items-center gap-2" aria-label="Accesos de contacto">
          <a
            href={siteConfig.contactChannels.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-placement="floating-whatsapp"
            aria-label="Escribir a SinergIA Tech por WhatsApp"
            title="WhatsApp"
            className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#25D366] text-[#082414] shadow-[0_8px_24px_rgba(37,211,102,0.3)] transition-transform hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] md:h-14 md:w-14"
          >
            <MessageCircle className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir asistente de inteligencia artificial"
            aria-expanded={open}
            title="Asistente de IA"
            className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-200/40 bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 text-slate-950 shadow-[0_8px_26px_rgba(34,211,238,0.38)] transition-transform hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] md:h-14 md:w-14"
          >
            <Bot className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
          </button>
      </div>

    </div>
  );
}
