'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { primaryNavigation } from '@/content/navigation';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const desktop = window.matchMedia('(min-width: 48rem)');
    if (desktop.matches) {
      onClose();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    closeRef.current?.focus();

    const onBreakpointChange = () => {
      if (desktop.matches) onClose();
    };

    desktop.addEventListener('change', onBreakpointChange);
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', onBreakpointChange);
    };
  }, [open, onClose]);

  return (
    <dialog
      ref={dialogRef}
      id="mobile-navigation-panel"
      aria-label="Menú principal"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-xs bg-transparent p-0 text-[var(--text-primary)] backdrop:bg-black/55 backdrop:backdrop-blur-xs"
    >
      <div className="flex min-h-full w-full flex-col border-l border-[var(--border-nav)] bg-[var(--bg-nav-solid)] p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <Link href="/" onClick={onClose} className="rounded-md">
            <Logo />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú de navegación"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Navegación móvil" className="mt-6 flex flex-col gap-1">
          <Link
            href="/"
            aria-current={pathname === '/' ? 'page' : undefined}
            onClick={onClose}
            className={cn(
              'rounded-lg px-3 py-3 text-base font-medium transition-colors',
              pathname === '/'
                ? 'bg-[var(--bg-surface-muted)] text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
            )}
          >
            Inicio
          </Link>
          {primaryNavigation.map((item) => {
            const path = item.href.split('#')[0];
            const active = path !== '/' && (pathname === path || pathname.startsWith(`${path}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={onClose}
                className={cn(
                  'rounded-lg px-3 py-3 text-base font-medium transition-colors',
                  active
                    ? 'bg-[var(--bg-surface-muted)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6">
          <ThemeToggle showLabel className="w-full justify-start px-3" />
        </div>
      </div>
    </dialog>
  );
}
