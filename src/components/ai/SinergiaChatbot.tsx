'use client';

import Link from 'next/link';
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

interface SinergiaChatbotProps {
  open: boolean;
  onClose: () => void;
}

export function SinergiaChatbot({ open, onClose }: SinergiaChatbotProps) {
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
  const listRef = useRef<HTMLDivElement>(null);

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
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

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
      role="dialog"
      aria-label="Asistente IA de SinergIA Tech"
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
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
            onClick={onClose}
            aria-label="Cerrar asistente IA"
            data-chat-close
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
              onClick={onClose}
              className="hover:text-[var(--accent-tech)] underline"
            >
              Ir a Pagos
            </Link>
            <Link
              href="/contacto#formulario-contacto"
              onClick={onClose}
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
  );
}
