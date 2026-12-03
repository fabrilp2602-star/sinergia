import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  glass?: boolean;
}

export function Card({ children, className, interactive = false, glass = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[var(--border-subtle)] p-6',
        glass ? 'glass-panel' : 'bg-[var(--bg-surface)]',
        interactive && 'neon-card-hover',
        className
      )}
    >
      {children}
    </div>
  );
}
