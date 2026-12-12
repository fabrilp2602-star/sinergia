'use client';

import { usePathname } from 'next/navigation';
import { type ReactNode } from 'react';
import { SiteShell } from './SiteShell';

export function PageShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '';
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');
  if (isAdminRoute) {
    return (
      <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        {children}
      </div>
    );
  }

  return <SiteShell pathname={pathname} contactDock={pathname !== '/login'}>{children}</SiteShell>;
}
