'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import {
  Bot,
  Briefcase,
  CreditCard,
  FolderKanban,
  MessageSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface MobileBottomNavProps {
  chatOpen: boolean;
  onToggleChat: () => void;
}

const LEFT_ITEMS = [
  { href: '/servicios', label: 'Servicios', icon: Briefcase },
  { href: '/proyectos', label: 'Proyectos', icon: FolderKanban },
];

const RIGHT_ITEMS = [
  { href: '/pagos', label: 'Pagos', icon: CreditCard },
  { href: '/contacto', label: 'Contacto', icon: MessageSquare },
];

export function MobileBottomNav({ chatOpen, onToggleChat }: MobileBottomNavProps) {
  const pathname = usePathname() ?? '/';

  const renderTab = (item: { href: string; label: string; icon: typeof Briefcase }) => {
    const Icon = item.icon;
    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'tactile-press relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 transition-colors',
          active
            ? 'text-[var(--accent-tech)]'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        )}
      >
        <Icon className="h-[20px] w-[20px] shrink-0" strokeWidth={active ? 2.2 : 1.8} aria-hidden="true" />
        <span className="text-[10px] font-medium tracking-tight leading-none whitespace-nowrap">
          {item.label}
        </span>
        {active && (
          <motion.span
            layoutId="mobile-bottom-active"
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            className="absolute bottom-0.5 h-[3px] w-5 rounded-full bg-[var(--accent-tech)]"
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
        <div className="grid grid-cols-5 items-end">
          {LEFT_ITEMS.map(renderTab)}

          {/* Boton central flotante elevado (Asistente IA 24/7) */}
          <div className="flex flex-col items-center justify-end pb-1">
            <motion.button
              type="button"
              onClick={onToggleChat}
              whileTap={{ scale: 0.92 }}
              animate={
                chatOpen
                  ? { scale: 1.04 }
                  : { boxShadow: ['0 0 0 0 rgba(34,211,238,0.45)', '0 0 0 12px rgba(34,211,238,0)', '0 0 0 0 rgba(34,211,238,0)'] }
              }
              transition={
                chatOpen
                  ? { duration: 0.2 }
                  : { duration: 2.6, repeat: Infinity, ease: 'easeOut' }
              }
              aria-expanded={chatOpen}
              aria-label={chatOpen ? 'Cerrar opciones de contacto' : 'Abrir opciones de contacto'}
              className="relative -mt-7 flex h-14 w-14 items-center justify-center rounded-full border-2 border-cyan-300/60 bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 text-slate-950 shadow-[0_8px_24px_rgba(34,211,238,0.45)] cursor-pointer"
            >
              <Bot className="h-6 w-6 stroke-[2.2]" aria-hidden="true" />
            </motion.button>
            <span className="mt-1 font-mono text-[10px] font-semibold tracking-tight text-[var(--accent-tech)] whitespace-nowrap">
              Ayuda
            </span>
          </div>

          {RIGHT_ITEMS.map(renderTab)}
        </div>
      </div>
    </nav>
  );
}
