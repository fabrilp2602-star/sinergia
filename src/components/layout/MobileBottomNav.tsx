'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import {
  Briefcase,
  Tag,
  FolderKanban,
  MessageSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const LEFT_ITEMS = [
  { href: '/servicios', label: 'Servicios', icon: Briefcase, color: 'text-cyan-600 dark:text-cyan-300' },
  { href: '/proyectos', label: 'Proyectos', icon: FolderKanban, color: 'text-violet-600 dark:text-violet-300' },
];

const RIGHT_ITEMS = [
  { href: '/#oferta-inicial', label: 'Precios', icon: Tag, color: 'text-amber-700 dark:text-amber-300' },
  { href: '/contacto#formulario-contacto', label: 'Contacto', icon: MessageSquare, color: 'text-emerald-700 dark:text-emerald-300' },
];

export function MobileBottomNav() {
  const pathname = usePathname() ?? '/';

  const renderTab = (item: { href: string; label: string; icon: typeof Briefcase; color: string }) => {
    const Icon = item.icon;
    const itemPath = item.href.split('#')[0];
    const active = pathname === itemPath || (itemPath !== '/' && pathname.startsWith(`${itemPath}/`));
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'tactile-press relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 transition-colors',
          active
            ? item.color
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        )}
      >
        <Icon className={cn('h-[20px] w-[20px] shrink-0', item.color)} strokeWidth={active ? 2.2 : 1.8} aria-hidden="true" />
        <span className="text-[10px] font-medium tracking-tight leading-none whitespace-nowrap">
          {item.label}
        </span>
        {active && (
          <motion.span
            layoutId="mobile-bottom-active"
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            className={cn('absolute bottom-0.5 h-[3px] w-5 rounded-full bg-current', item.color)}
          />
        )}
      </Link>
    );
  };

  return (
    <nav
      aria-label="Barra de navegación móvil"
      className="fixed inset-x-0 bottom-0 z-40 md:hidden"
    >
      <div className="relative mx-auto max-w-lg rounded-t-[26px] border-t border-[var(--border-strong)] bg-[var(--bg-nav-scrolled)] px-2 pt-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-10px_36px_rgba(0,0,0,0.22)] backdrop-blur-xl dark:shadow-[0_-12px_40px_rgba(0,0,0,0.72)]">
        <div className="grid grid-cols-4 items-end">
          {LEFT_ITEMS.map(renderTab)}
          {RIGHT_ITEMS.map(renderTab)}
        </div>
      </div>
    </nav>
  );
}
