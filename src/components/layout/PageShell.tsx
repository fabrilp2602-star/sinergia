'use client';

import { usePathname } from 'next/navigation';
import { type ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { MobileBottomNav } from './MobileBottomNav';
import { SinergiaChatbot } from '@/components/ai/SinergiaChatbot';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';

export function PageShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '';
  const isAdminRoute = pathname.startsWith('/admin');
  if (isAdminRoute) {
    return (
      <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--btn-primary-bg)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--btn-primary-fg)]"
      >
        Saltar al contenido principal
      </a>
      <ScrollProgress />
      <SiteHeader />
      <main id="contenido-principal" className="flex-1">
        {children}
      </main>
      <div className="pb-0">
        <SiteFooter />
      </div>
      <SinergiaChatbot />
      <WhatsAppFloat />
      <MobileBottomNav />
    </div>
  );
}
