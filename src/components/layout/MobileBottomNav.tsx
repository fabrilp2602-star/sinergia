'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, MessageSquare, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/site-config';

const RIGHT_ITEMS = [
  { href: '/#precios', label: 'Precios', icon: Tag, color: 'text-[var(--accent-tech)]' },
  {
    href: '/contacto#formulario-contacto',
    label: 'Contacto',
    icon: MessageSquare,
    color: 'text-[var(--accent-ai)]',
  },
];

export function MobileBottomNav() {
  const pathname = usePathname() ?? '/';
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onState = (e: Event) => {
      const detail = (e as CustomEvent<{ open?: boolean }>).detail;
      if (typeof detail?.open === 'boolean') {
        setChatOpen(detail.open);
      }
    };
    window.addEventListener('sinergia:chat-state', onState);
    return () => window.removeEventListener('sinergia:chat-state', onState);
  }, []);

  const toggleAiChat = () => {
    window.dispatchEvent(new CustomEvent('sinergia:toggle-chat'));
  };

  const renderTab = (item: {
    href: string;
    label: string;
    icon: typeof Briefcase;
    color: string;
  }) => {
    const Icon = item.icon;
    const itemPath = item.href.split('#')[0];
    const isHashLink = item.href.includes('#');
    const active =
      !isHashLink &&
      (pathname === itemPath || (itemPath !== '/' && pathname.startsWith(`${itemPath}/`)));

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
        <Icon
          className={cn('h-[20px] w-[20px] shrink-0', item.color)}
          strokeWidth={active ? 2.2 : 1.8}
          aria-hidden="true"
        />
        <span className="text-[10px] leading-none font-medium tracking-tight whitespace-nowrap">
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

  const serviciosActive = pathname === '/servicios' || pathname.startsWith('/servicios/');

  return (
    <nav
      aria-label="Barra de navegación móvil"
      className="fixed inset-x-0 bottom-0 z-40 md:hidden"
    >
      <div className="relative mx-auto max-w-lg rounded-t-[26px] border-t border-[var(--border-strong)] bg-[var(--bg-nav-scrolled)] px-2 pt-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-10px_36px_rgba(0,0,0,0.22)] backdrop-blur-xl dark:shadow-[0_-12px_40px_rgba(0,0,0,0.78)]">
        <div className="flex items-end justify-between gap-1">
          {/* Izquierda: Servicios + Botón IA con miniatura real del Bot */}
          <div className="grid flex-1 grid-cols-2">
            {renderTab({
              href: '/servicios',
              label: 'Servicios',
              icon: Briefcase,
              color: 'text-[var(--accent-cyan)]',
            })}

            <button
              type="button"
              onClick={toggleAiChat}
              aria-label="Abrir Asistente de Inteligencia Artificial"
              aria-pressed={chatOpen}
              className={cn(
                'tactile-press relative flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-colors',
                chatOpen || (!serviciosActive && chatOpen)
                  ? 'text-[var(--accent-tech)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              <span className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-full border border-[#19c1d2]/70 bg-white p-0.5 shadow-2xs">
                <Image
                  src="/images/brand/sinergia-bot-head.png"
                  alt=""
                  width={22}
                  height={22}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="text-[10px] leading-none font-semibold tracking-tight whitespace-nowrap text-[var(--accent-tech)]">
                Bot IA
              </span>
              {chatOpen && (
                <span className="absolute bottom-0.5 h-[3px] w-5 rounded-full bg-[var(--accent-tech)]" />
              )}
            </button>
          </div>

          {/* Botón central WhatsApp */}
          <div className="-mt-5 flex flex-col items-center px-1 pb-1">
            <Link
              href={siteConfig.contactChannels.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
              className="tactile-press flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/40 transition-transform hover:scale-105 active:scale-95"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-7 w-7 text-white"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </Link>
            <span className="mt-1 text-[9px] font-semibold text-[#25D366]">WhatsApp</span>
          </div>

          {/* Derecha: Precios + Contacto */}
          <div className="grid flex-1 grid-cols-2">{RIGHT_ITEMS.map(renderTab)}</div>
        </div>
      </div>
    </nav>
  );
}
