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
            Registrado en CRM {result.leadId ? `· Ref ${result.leadId}` : ''}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text-primary)]">
            Recibimos tu consulta correctamente
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Área seleccionada:{' '}
            <span className="font-medium text-[var(--text-primary)]">
              {result.summary.interestLabel}
            </span>
            . Tu caso ya figura en nuestro CRM operativo para seguimiento.
          </p>
        </div>
      </div>

      {result.aiReply ? (
        <div className="mt-6 rounded-xl border border-[var(--accent-ai)]/35 bg-[var(--accent-ai-soft)] p-4">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-ai)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Respuesta inicial del asistente IA de SinergIA Tech</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap text-[var(--text-primary)]">
            {result.aiReply}
          </p>
        </div>
      ) : (
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-tech)]" aria-hidden="true" />
          <p>
            Tu consulta quedó guardada en el CRM. La respuesta automática personalizada con IA se activará en cuanto se configure <code className="font-mono">GEMINI_API_KEY</code> en el entorno del servidor.
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <Button type="button" variant="secondary" onClick={onReset}>
          Enviar otra consulta
        </Button>
        <LinkButton href="/pagos" variant="primary">
          Ver opciones de pago
        </LinkButton>
        <LinkButton href="/servicios" variant="ghost">
          Explorar servicios
        </LinkButton>
      </div>
    </div>
  );
}
