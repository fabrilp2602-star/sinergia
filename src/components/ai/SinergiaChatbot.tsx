'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Loader2,
  MessageCircle,
  Mic,
  MicOff,
  Send,
  Sparkles,
  UserPlus,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { DesktopSplineBot } from '@/components/ai/DesktopSplineBot';
import { useSpeechChat } from '@/components/ai/useSpeechChat';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/site-config';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_PROMPTS = [
  '¿Qué incluye la landing page desde USD 50?',
  '¿Cómo pago por transferencia al Banco Pichincha?',
  'Quiero automatizar mi WhatsApp con IA 24/7',
];

interface SinergiaChatbotProps { open?: boolean; onOpenChange?: (nextOpen: boolean) => void; }

export function SinergiaChatbot({ open: controlledOpen, onOpenChange }: SinergiaChatbotProps = {}) {
  const pathname = usePathname() ?? '/';
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const { speaking, listening, speakText, stopSpeaking, toggleMicrophone: toggleMic } =
    useSpeechChat();

  const setOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      const resolved = typeof next === 'function' ? next(open) : next;
      if (!resolved) stopSpeaking();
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
    },
    [onOpenChange, open, stopSpeaking]
  );

  const [conversationId, setConversationId] = useState<string | undefined>(undefined);
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      role: 'assistant',
      text: 'Hola, soy SinergIA Bot. Puedo orientarte por texto o por voz sobre páginas web desde 50 dólares, software a medida, automatización de WhatsApp con IA o formas de pago en Ecuador. ¿Qué proyecto tienes en mente?',
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLeadDrawer, setShowLeadDrawer] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [visitorContact, setVisitorContact] = useState('');
  const [linkedLeadId, setLinkedLeadId] = useState<string | null>(null);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [whatsappDockVisible, setWhatsappDockVisible] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const toggleVoiceOutput = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (next) {
      const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant');
      if (lastAssistant) speakText(lastAssistant.text);
    } else {
      stopSpeaking();
    }
  };

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    const handleToggle = () => setOpen((prev) => !prev);
    window.addEventListener('sinergia:open-chat', handleOpen);
    window.addEventListener('sinergia:toggle-chat', handleToggle);
    return () => {
      window.removeEventListener('sinergia:open-chat', handleOpen);
      window.removeEventListener('sinergia:toggle-chat', handleToggle);
    };
  }, [setOpen]);

  // Visibilidad del botón WhatsApp flotante en escritorio (se oculta en Hero y en Footer)
  useEffect(() => {
    const updateDock = () => {
      if (pathname === '/contacto') {
        setWhatsappDockVisible(false);
        return;
      }
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const footer = document.querySelector<HTMLElement>('footer[data-contact-zone]');
      const inFooter = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 24
        : false;
      setWhatsappDockVisible(y >= 300 && !inFooter && !open);
    };

    updateDock();
    window.addEventListener('scroll', updateDock, { passive: true });
    window.addEventListener('resize', updateDock);
    return () => {
      window.removeEventListener('scroll', updateDock);
      window.removeEventListener('resize', updateDock);
    };
  }, [pathname, open]);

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
  }, [open, setOpen]);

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
        const fallbackMsg =
          data.error ?? 'No fue posible obtener respuesta del asistente en este momento.';
        setError(fallbackMsg);
        if (voiceEnabled) speakText(fallbackMsg);
        return;
      }

      if (data.conversationId) setConversationId(data.conversationId);
      if (data.linkedLeadId) setLinkedLeadId(data.linkedLeadId);
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply! }]);
      if (voiceEnabled) speakText(data.reply);
    } catch {
      setError('Error de conexión con el servidor de IA. Intenta nuevamente.');
    } finally {
      setSending(false);
    }
  };

  const toggleMicrophone = () => {
    toggleMic(
      (transcript) => {
        setVoiceEnabled(true);
        void sendMessage(transcript);
      },
      () => {
        setError('Tu navegador no soporta dictado por voz. Escribe tu consulta abajo.');
      }
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <>
      {/* Bot 3D vivo global en Escritorio: Hero -> Miniatura esquina -> Tamaño original junto al Chat (y oculto en Footer) */}
      <DesktopSplineBot chatOpen={open} onToggleChat={() => setOpen((p) => !p)} />

      {open && (
        <div
          role="dialog"
          aria-label="Asistente IA de SinergIA Tech"
          className="kowalski-popover fixed right-4 bottom-24 z-[80] flex h-[min(450px,calc(100dvh-8.5rem))] max-h-[calc(100dvh-8.5rem)] min-h-0 w-[min(360px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl lg:right-6 lg:bottom-6"
        >
          {/* Cabecera: en celular SOLO la cabeza del bot (`sinergia-bot-head.png`), más botón de Sonido/Voz */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#19c1d2] bg-white p-0.5 shadow-xs">
                <Image
                  src="/images/brand/sinergia-bot-head.png"
                  alt="Cabeza de SinergIA Bot"
                  width={34}
                  height={34}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-sm font-bold text-[var(--text-primary)]">SinergIA Bot</p>
                <p className="font-mono text-[10.5px] text-[var(--text-muted)]">
                  {speaking ? 'Hablando en voz alta…' : 'Texto y voz · En línea'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* Activar / desactivar lectura por voz */}
              <button
                type="button"
                onClick={toggleVoiceOutput}
                aria-label={voiceEnabled ? 'Desactivar sonido de voz' : 'Activar sonido para que lea las respuestas'}
                aria-pressed={voiceEnabled}
                title={voiceEnabled ? 'Silenciar voz del bot' : 'Activar voz del bot'}
                className={cn(
                  'tactile-press inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border px-2 font-mono text-[10px] font-semibold transition-colors',
                  voiceEnabled ? 'border-[#19c1d2] bg-[#19c1d2]/20 text-[var(--accent-tech)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {voiceEnabled ? <><Volume2 className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" /><span>Voz ON</span></> : <><VolumeX className="h-3.5 w-3.5" aria-hidden="true" /><span>Voz</span></>}
              </button>

              <button
                type="button"
                onClick={() => setShowLeadDrawer((v) => !v)}
                aria-label="Dejar mis datos para recibir seguimiento"
                title="Dejar mis datos"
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
                <p>{turn.text}</p>
                {turn.role === 'assistant' && (
                  <button
                    type="button"
                    onClick={() => {
                      setVoiceEnabled(true);
                      speakText(turn.text);
                    }}
                    className="mt-1.5 inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] font-semibold text-[var(--accent-tech)] hover:underline"
                  >
                    <Volume2 className="h-3 w-3" aria-hidden="true" />
                    Escuchar respuesta
                  </button>
                )}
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
                <a href={siteConfig.contactChannels.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[var(--accent-tech)] underline">
                  WhatsApp <MessageCircle className="h-3 w-3" aria-hidden="true" />
                </a>
                <Link href="/pagos" onClick={() => setOpen(false)} className="underline hover:text-[var(--accent-tech)]">Ir a Pagos</Link>
                <Link href="/contacto#formulario-contacto" onClick={() => setOpen(false)} className="underline hover:text-[var(--accent-tech)]">Contacto</Link>
              </div>
              <span className="inline-flex items-center gap-1 font-mono">
                <Sparkles className="h-3 w-3 text-[var(--accent-tech)]" aria-hidden="true" />
                <span>IA</span>
              </span>
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMicrophone}
                aria-label={listening ? 'Detener micrófono' : 'Hablar por micrófono con el asistente'}
                aria-pressed={listening}
                title={listening ? 'Escuchando… toca para detener' : 'Hablar por micrófono'}
                className={cn(
                  'tactile-press inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors',
                  listening
                    ? 'border-[#19c1d2] bg-[#19c1d2] text-[#011a46]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--accent-tech)] hover:text-[var(--text-primary)]'
                )}
              >
                {listening ? (
                  <MicOff className="h-4 w-4 animate-pulse" aria-hidden="true" />
                ) : (
                  <Mic className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={listening ? 'Escuchando tu voz…' : 'Escribe o usa el micrófono…'}
                maxLength={1200}
                aria-label="Escribe tu consulta para el asistente IA"
                className="min-w-0 flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-tech)] focus:outline-none"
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

      {/* Botón flotante WhatsApp en escritorio arriba del mini-Bot 3D (se oculta en Hero, en Footer y cuando el chat está abierto) */}
      <div
        className={cn(
          'fixed right-7 bottom-[6.8rem] z-50 hidden lg:flex',
          'transition-[opacity,transform] duration-250 ease-out',
          whatsappDockVisible
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-3 scale-75 opacity-0'
        )}
      >
        <a
          href={siteConfig.contactChannels.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          data-placement="floating-whatsapp"
          aria-label="Escribir a SinergIA Tech por WhatsApp"
          title="WhatsApp directo"
          className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#25D366] text-white shadow-[0_10px_26px_-6px_rgba(37,211,102,0.48)] hover:-translate-y-0.5 hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
