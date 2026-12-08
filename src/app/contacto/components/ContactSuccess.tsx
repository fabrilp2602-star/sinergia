import { CheckCircle2, Info, Sparkles } from 'lucide-react';
import type { ContactSubmissionResult } from '@/types/forms';
import { Button, LinkButton } from '@/components/ui/Button';

interface ContactSuccessProps {
  result: ContactSubmissionResult;
  onReset: () => void;
}

export function ContactSuccess({ result, onReset }: ContactSuccessProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="glass-panel rounded-2xl border border-[var(--accent-energy)] p-6 sm:p-8"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-energy)]"
          aria-hidden="true"
        />
        <div>
          <p className="font-mono text-xs font-medium text-[var(--accent-energy)]">
            Consulta recibida {result.leadId ? `· Ref ${result.leadId.slice(-6).toUpperCase()}` : ''}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text-primary)]">
            Gracias, ya tenemos tu consulta
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Área seleccionada:{' '}
            <span className="font-medium text-[var(--text-primary)]">
              {result.summary.interestLabel}
            </span>
            . Te respondemos en menos de 24 horas hábiles. Si quieres avanzar ahora, continúa por WhatsApp.
          </p>
        </div>
      </div>

      {result.aiReply ? (
        <div className="mt-6 rounded-xl border border-[var(--accent-ai)]/35 bg-[var(--accent-ai-soft)] p-4">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-ai)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Primera respuesta de nuestro asistente</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-[var(--text-primary)]">
            {result.aiReply}
          </p>
        </div>
      ) : (
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-tech)]" aria-hidden="true" />
          <p>
            Revisaremos tu caso y te escribiremos con un primer paso claro y un precio de referencia.
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {result.whatsappHandoff && (
          <a
            href={result.whatsappHandoff}
            target="_blank"
            rel="noopener noreferrer"
            data-placement="contact-success"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-[#0b1a10] transition-transform hover:-translate-y-0.5"
          >
            Continuar por WhatsApp
          </a>
        )}
        <LinkButton href="/servicios" variant="secondary">
          Ver servicios
        </LinkButton>
        <Button type="button" variant="ghost" onClick={onReset}>
          Enviar otra consulta
        </Button>
      </div>
    </div>
  );
}
