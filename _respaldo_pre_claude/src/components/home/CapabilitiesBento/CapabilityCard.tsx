import type { ServiceCapability } from '@/types/content';
import { cn } from '@/lib/utils';
import { CapabilityMicroDemo } from './CapabilityMicroDemo';

interface CapabilityCardProps {
  capability: ServiceCapability;
  className?: string;
}

export function CapabilityCard({ capability, className }: CapabilityCardProps) {
  return (
    <article
      data-capability={capability.index}
      className={cn(
        'capability-color flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-[border-color,transform,box-shadow] duration-150 hover:border-[var(--border-strong)]',
        className
      )}
    >
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-mono text-xs tabular-nums text-[var(--accent-tech)]">
            {capability.index}.
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Capacidad técnica
          </span>
        </div>

        <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          {capability.title}
        </h3>

        <div className="mt-4 space-y-3 text-sm leading-relaxed">
          <p className="text-[var(--text-secondary)]">
            <span className="font-medium text-[var(--text-primary)]">Problema: </span>
            {capability.problem}
          </p>
          <p className="text-[var(--text-secondary)]">
            <span className="font-medium text-[var(--text-primary)]">Entregable típico: </span>
            {capability.deliverable}
          </p>
        </div>
      </div>

      <CapabilityMicroDemo type={capability.demoType} />
    </article>
  );
}
