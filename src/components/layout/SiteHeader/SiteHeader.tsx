'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { primaryNavigation } from '@/content/navigation';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { LinkButton } from '@/components/ui/Button';
import { ThemeToggle } from './ThemeToggle';
import { MobileMenu } from './MobileMenu';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScroll = () => {
      const y = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0
      );
      setScrolled(y > 12);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    document.addEventListener('scroll', updateScroll, { passive: true, capture: true });

    let observer: IntersectionObserver | null = null;
    if (sentinelRef.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry) return;
          if (!entry.isIntersecting) {
            setScrolled(true);
          } else {
            updateScroll();
          }
        },
        { threshold: 0 }
      );
      observer.observe(sentinelRef.current);
    }

    return () => {
      window.removeEventListener('scroll', updateScroll);
      document.removeEventListener('scroll', updateScroll, true);
      observer?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-3"
      />
      <header
        data-scrolled={scrolled ? 'true' : 'false'}
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,padding,box-shadow] duration-200 ease-out',
          scrolled ? 'py-2.5' : 'border-b border-transparent bg-transparent py-4'
        )}
      >
        <Container className="flex min-w-0 items-center justify-between gap-2 sm:gap-6">
          {/* Zona 1: Marca en una sola linea */}
          <Link
            href="/"
            aria-label="SinergIA Tech — Ir al inicio"
            className="rounded-md py-1"
          >
            <Logo />
          </Link>

          {/* Zona 2: Enlaces principales concisos */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 md:flex"
          >
            {primaryNavigation.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent-tech)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zona 3: Selector de tema siempre activo + CTA principal */}
          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle />
            <LinkButton
              href="/contacto"
              size="sm"
              className="hidden md:inline-flex"
            >
              <span className="lg:hidden">Contacto</span><span className="hidden lg:inline">Cuéntanos tu proyecto</span>
            </LinkButton>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-panel"
              aria-label="Abrir menú de navegación"
              className="tactile-press inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] md:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        open={mobileOpen}
        pathname={pathname}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
