'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/ui/ThemeProvider';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted ? theme === 'dark' : true;
  const label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={cn(
        'tactile-press inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3 text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)] cursor-pointer',
        className
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
      )}
      {showLabel ? (
        <span className="text-xs font-medium whitespace-nowrap">
          {isDark ? 'Modo claro' : 'Modo oscuro'}
        </span>
      ) : (
        <span className="hidden text-xs font-medium whitespace-nowrap lg:inline">
          {isDark ? 'Claro' : 'Oscuro'}
        </span>
      )}
    </button>
  );
}
