'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { X } from 'lucide-react';
import { primaryNavigation } from '@/content/navigation';
import { LinkButton } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/site-config';

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-navigation-panel"
      role="dialog"
      aria-modal="true"
      aria-label="Menú principal"
      className="fixed inset-0 z-50 md:hidden"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-[var(--border-nav)] bg-[var(--bg-nav-solid)] p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <Link href="/" onClick={onClose} className="rounded-md">
            <Logo />
          </Link>
          <button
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
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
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
          <LinkButton href={siteConfig.contactChannels.whatsapp} external onClick={onClose} className="w-full">
            Escribir por WhatsApp
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
