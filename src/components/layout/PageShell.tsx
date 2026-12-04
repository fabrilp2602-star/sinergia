'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { MessageCircle, Bot, X } from 'lucide-react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { MobileBottomNav } from './MobileBottomNav';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { SinergiaChatbot } from '@/components/ai/SinergiaChatbot';

export function PageShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '';
  const [chatOpen, setChatOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  const isAdminRoute = pathname.startsWith('/admin');
  const isLoginRoute = pathname.startsWith('/login');
  const showFloatingContact = !isLoginRoute && pathname !== '/';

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
      <div ref={footerRef} className="pb-22 md:pb-0">
        <SiteFooter />
      </div>
      {!isLoginRoute && (
        <>
          {!footerVisible && showFloatingContact && <>
            <SinergiaChatbot open={chatOpen} onOpenChange={setChatOpen} />
            <div className="fixed right-4 bottom-24 z-50 md:right-6 md:bottom-6">
              {menuOpen && !chatOpen && <div className="mb-3 w-64 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 shadow-xl" role="group" aria-label="Opciones de contacto">
                <button type="button" onClick={() => { setMenuOpen(false); setChatOpen(true); }} className="flex w-full items-center gap-3 rounded-xl p-3 text-left text-sm text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"><Bot className="h-5 w-5 text-[var(--accent-tech)]" /> Asistente IA</button>
                <a href="https://wa.me/593958839655" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl p-3 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"><MessageCircle className="h-5 w-5 text-emerald-500" /> WhatsApp</a>
              </div>}
              <button type="button" onClick={() => { if (chatOpen) setChatOpen(false); else setMenuOpen(!menuOpen); }} aria-expanded={menuOpen || chatOpen} aria-label="Opciones de contacto" className="hidden min-h-12 items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 text-sm font-semibold text-[var(--btn-primary-fg)] shadow-xl md:inline-flex">{menuOpen || chatOpen ? <X size={18} /> : <MessageCircle size={18} />} Contacto</button>
            </div>
          </>}
          {!footerVisible && <MobileBottomNav
            chatOpen={menuOpen || chatOpen}
            onToggleChat={() => { if (chatOpen) setChatOpen(false); else setMenuOpen((prev) => !prev); }}
          />}
        </>
      )}
    </div>
  );
}
