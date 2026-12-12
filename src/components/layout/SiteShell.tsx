import type { ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { FloatingActionDock } from './FloatingActionDock/FloatingActionDock';

interface SiteShellProps {
  children: ReactNode;
  pathname: string;
  contactDock: boolean;
}

export function SiteShell({ children, pathname, contactDock }: SiteShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-[var(--btn-primary-bg)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--btn-primary-fg)]"
      >
        Saltar al contenido principal
      </a>
      <ScrollProgress />
      <SiteHeader />
      <main id="contenido-principal" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <SiteFooter />
      {contactDock && <FloatingActionDock pathname={pathname} />}
    </div>
  );
}
