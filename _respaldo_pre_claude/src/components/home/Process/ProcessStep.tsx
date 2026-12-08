import type { ProcessStepItem } from '@/types/content';
import { cn } from '@/lib/utils';

interface ProcessStepProps {
  item: ProcessStepItem;
  active: boolean;
  completed: boolean;
  onSelect: () => void;
}

export function ProcessStep({ item, active, completed, onSelect }: ProcessStepProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={cn(
        'flex h-full w-full flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-150 cursor-pointer',
        active
          ? 'border-[var(--accent-tech)] bg-[var(--accent-tech-soft)]'
          : completed
          ? 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
      )}
    >
      <div>
        <span
          className={cn(
            'font-mono text-xs tabular-nums',
            active || completed ? 'text-[var(--accent-tech)]' : 'text-[var(--text-muted)]'
          )}
        >
          {item.step}.
        </span>
        <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {item.summary}
        </p>
      </div>

      <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
        Entrega: <span className="text-[var(--text-primary)]">{item.output}</span>
      </p>
    </button>
  );
}
