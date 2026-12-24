'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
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

interface SinergiaChatbotProps {
  open?: boolean;
  onOpenChange?: (nextOpen: boolean) => void;
}

export function SinergiaChatbot({
  open: controlledOpen,
  onOpenChange,
}: SinergiaChatbotProps = {}) {
  const pathname = usePathname() ?? '/';
  const isHomePage = pathname === '/';
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(open) : next;
    if (onOpenChange) {
      onOpenChange(resolved);
    } else {
      setInternalOpen(resolved);
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('sinergia:chat-state', { detail: { open: resolved } })
      );
    }
  };

  const [conversationId, setConversationId] = useState<string | undefined>(undefined);
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      role: 'assistant',
      text: 'Hola, soy el bot inteligente de SinergIA Tech. Puedo orientarte sobre sitios web desde USD 50, plataformas a medida, automatizaciones, IA aplicada o pagos en Ecuador e internacionales. ¿Qué proyecto tienes en mente?',
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLeadDrawer, setShowLeadDrawer] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [visitorContact, setVisitorContact] = useState('');
  const [linkedLeadId, setLinkedLeadId] = useState<string | null>(null);
  const [dockVisible, setDockVisible] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  // Escucha eventos desde el Bot 3D del Hero (escritorio) y desde el botón "Bot IA" del MobileBottomNav
  useEffect(() => {
    const handleOpen = () => setOpen(true);
    const handleToggle = () => setOpen((prev) => !prev);
    window.addEventListener('sinergia:open-chat', handleOpen);
    window.addEventListener('sinergia:toggle-chat', handleToggle);
    return () => {
      window.removeEventListener('sinergia:open-chat', handleOpen);
      window.removeEventListener('sinergia:toggle-chat', handleToggle);
    };
  });

  // El dock flotante aparece tras un scroll mediano (~310px)
  useEffect(() => {
    const updateDock = () => {
      if (pathname === '/contacto') {
        setDockVisible(false);
        return;
      }
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const footer = document.querySelector<HTMLElement>('footer[data-contact-zone]');
      const footerVisible = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 30
        : false;

      setDockVisible(y >= 310 && !footerVisible);
    };

    updateDock();
    window.addEventListener('scroll', updateDock, { passive: true });
    window.addEventListener('resize', updateDock);
    return () => {
      window.removeEventListener('scroll', updateDock);
      window.removeEventListener('resize', updateDock);
    };
  }, [pathname]);

  useEffect(() => {
    if (open && listRef.current && messages.length === 1) {
      listRef.current.scrollTop = 0;
    }
  }, [open, messages.length]);

  useEffect(() => {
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
  });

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
          data.error ?? 'No fue posible obtener respuesta del asistente en este momento.'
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
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Asistente IA de SinergIA Tech"
          className="kowalski-popover fixed right-4 bottom-24 z-[80] flex h-[min(420px,calc(100dvh-9rem))] max-h-[calc(100dvh-9rem)] min-h-0 w-[min(350px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl lg:right-6 lg:bottom-[7.25rem]"
        >
          {/* Cabecera con la miniatura real del Bot */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#19c1d2] bg-white shadow-sm">
                <Image
                  src="/images/brand/sinergia-bot-mini.png"
                  alt="SinergIA Bot"
                  width={38}
                  height={38}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  SinergIA Bot
                </p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  IA en línea · Respuesta inmediata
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
                  'tactile-press inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border text-xs transition-colors',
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
                className="tactile-press inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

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

          <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((turn, index) => (
              <div
                key={`${turn.role}-${index}`}
                className={cn(
                  'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap',
                  turn.role === 'user'
                    ? 'ml-auto bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)]'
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
                    className="tactile-press block w-full cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-left text-xs text-[var(--text-secondary)] hover:border-[var(--accent-tech)] hover:text-[var(--text-primary)]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.contactChannels.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-tech)] underline"
                >
                  WhatsApp
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                </a>
                <Link
                  href="/pagos"
                  onClick={() => setOpen(false)}
                  className="underline hover:text-[var(--accent-tech)]"
                >
                  Ir a Pagos
                </Link>
                <Link
                  href="/contacto#formulario-contacto"
                  onClick={() => setOpen(false)}
                  className="underline hover:text-[var(--accent-tech)]"
                >
                  Contacto
                </Link>
              </div>
              <span className="inline-flex items-center gap-1 font-mono">
                <Sparkles className="h-3 w-3 text-[var(--accent-tech)]" aria-hidden="true" />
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
                className="tactile-press inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)] disabled:opacity-45"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* En ESCRITORIO:
          - En `/` (Home): el propio Bot 3D vivo del Hero baja y se queda estacionado en `right-4 bottom-4` (82x82px), así que aquí solo mostramos WhatsApp arriba de él (`bottom-[6.6rem]`).
          - En `/servicios`, `/proyectos`, `/nosotros`: mostramos WhatsApp + la miniatura exacta de cuerpo entero del Bot (`sinergia-bot-mini.png`) dentro del círculo blanco luminoso! */}
      <div
        className={cn(
          'fixed right-6 z-50 hidden flex-col items-center gap-3 lg:flex',
          isHomePage ? 'bottom-[6.8rem]' : 'bottom-5',
          'transition-[opacity,transform] duration-300 ease-out',
          dockVisible
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-4 scale-75 opacity-0'
        )}
        aria-label="Accesos rápidos de conversación"
      >
        <a
          href={siteConfig.contactChannels.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          data-placement="floating-whatsapp"
          aria-label="Escribir a SinergIA Tech por WhatsApp"
          title="WhatsApp directo"
          className="tactile-press inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#25D366] text-white shadow-[0_10px_26px_-6px_rgba(37,211,102,0.48)] hover:-translate-y-0.5 hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>

        {!isHomePage && (
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Abrir Bot de Inteligencia Artificial"
            aria-expanded={open}
            title="Hablar con SinergIA Bot"
            className="group tactile-press relative inline-flex h-[74px] w-[74px] cursor-pointer items-center justify-center rounded-full border-2 border-[#19c1d2] bg-gradient-to-b from-white via-[#f4fbff] to-[#dff5fb] p-1 shadow-[0_12px_34px_-6px_rgba(25,193,210,0.58)] hover:-translate-y-0.5 hover:scale-105"
          >
            <Image
              src="/images/brand/sinergia-bot-mini.png"
              alt="SinergIA Bot"
              width={66}
              height={66}
              className="h-full w-full object-contain drop-shadow-[0_2px_4px_rgba(1,26,70,0.28)]"
            />
            <span className="absolute -top-1 -right-1 rounded-full bg-[#011a46] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#75e8e4] ring-1 ring-[#19c1d2]">
              IA
            </span>
          </button>
        )}
      </div>
    </>
  );
}
