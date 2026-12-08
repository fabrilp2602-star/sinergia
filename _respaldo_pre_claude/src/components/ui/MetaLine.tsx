import { Fragment } from 'react';
import { cn } from '@/lib/utils';

interface MetaLineProps {
  items: string[];
  className?: string;
  accentFirst?: boolean;
}

/**
 * Metadatos tipograficos limpios sin cajas ni capsulas pill.
 */
export function MetaLine({ items, className, accentFirst = false }: MetaLineProps) {
  const validItems = items.filter(Boolean);
  if (validItems.length === 0) return null;

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[var(--text-muted)]',
        className
      )}
    >
      {validItems.map((item, idx) => (
        <Fragment key={`${item}-${idx}`}>
          {idx > 0 && (
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              ·
            </span>
          )}
          <span
            className={cn(
              idx === 0 && accentFirst && 'font-medium text-[var(--accent-tech)]'
            )}
          >
            {item}
          </span>
        </Fragment>
      ))}
    </div>
  );
}
