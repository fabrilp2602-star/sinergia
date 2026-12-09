'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import {
  Briefcase,
  CreditCard,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
  ShieldCheck,
  Users,
  UserRoundCog,
  X,
} from 'lucide-react';
import { useAdminAuth } from '@/components/admin/AdminAuthContext';
import { ThemeToggle } from '@/components/layout/SiteHeader/ThemeToggle';
import { useAdminData } from './AdminDataContext';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/admin', label: 'Resumen & KPIs', icon: LayoutDashboard },
  { href: '/admin/crm', label: 'CRM Leads & WhatsApp IA', icon: Users },
  { href: '/admin/operaciones', label: 'Clientes, Proyectos & Tareas', icon: Briefcase },
  { href: '/admin/pagos', label: 'Cotizaciones & Pagos ERP', icon: CreditCard },
  { href: '/admin/auditoria', label: 'Medios, Roles & Auditoría', icon: ShieldCheck },
  { href: '/admin/usuarios', label: 'Usuarios y roles', icon: UserRoundCog, superOnly: true },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/admin';
  const router = useRouter();
  const { isAuthenticated, actor, logout } = useAdminAuth();
  const { loading, refresh } = useAdminData();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !actor) {
    return (
      <div className="flex min-h-dvh items-center justify-center p-6 text-sm text-[var(--text-secondary)]">
        Verificando sesión interna...
      </div>
    );
  }

  const visibleItems = NAV_ITEMS.filter((item) => !('superOnly' in item) || actor.role === 'super');
  const currentItem = visibleItems.find((item) => item.href === pathname) ?? visibleItems[0];

  return (
    <div className="flex min-h-dvh bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Sidebar desktop */}
      <aside className="sticky top-0 hidden h-dvh w-68 shrink-0 flex-col self-start border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:flex">
        <div className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] px-5">
          <Link href="/admin" className="inline-flex min-w-0 items-center gap-2 font-[family-name:var(--font-display)] text-sm font-semibold">
            <Image src="/images/brand/sinergia-icon.png" alt="" width={30} height={30} priority className="h-8 w-8 shrink-0 object-contain" />
            SinergIA <span className="text-[var(--accent-tech)]">ERP / CRM</span>
          </Link>
          <span className="rounded border border-[var(--accent-energy)]/40 bg-[var(--accent-energy-soft)] px-2 py-0.5 font-mono text-[10px] uppercase text-[var(--accent-energy)]">
            {actor.role}
          </span>
        </div>

        <div className="border-b border-[var(--border-subtle)] px-4 py-3 text-xs">
          <p className="truncate font-semibold text-[var(--text-primary)]">{actor.email}</p>
          <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">Sesión Owner activa</p>
        </div>

        <nav aria-label="Navegación administrativa" className="min-h-0 flex-1 space-y-1 overflow-y-auto p-3">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'tactile-press flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-[var(--accent-tech-soft)] text-[var(--accent-tech)] border border-[var(--accent-tech)]/25'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] border border-transparent'
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[var(--border-subtle)] p-4 text-xs">
          <div className="mt-3 flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sitio</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                logout();
                router.replace('/login');
              }}
              className="tactile-press inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-2 text-xs font-medium text-red-600 dark:text-red-300 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Drawer movil */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 max-w-[85vw] border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <span className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-sm font-semibold">
                <Image src="/images/brand/sinergia-icon.png" alt="" width={28} height={28} className="h-7 w-7 shrink-0 object-contain" />
                SinergIA ERP / CRM
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Cerrar menú administrativo"
                className="p-1.5 text-[var(--text-secondary)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-3 flex-1 space-y-1">
              {visibleItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium',
                      active
                        ? 'bg-[var(--accent-tech-soft)] text-[var(--accent-tech)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)]'
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={() => {
                logout();
                router.replace('/login');
              }}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 py-2.5 text-xs font-medium text-red-600 dark:text-red-300"
            >
              <LogOut className="h-4 w-4" />
              <span>Cerrar sesión</span>
            </button>
          </div>
          <button
            type="button"
            aria-label="Cerrar fondo"
            className="flex-1 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Columna principal */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-nav-scrolled)] px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú administrativo"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                Panel Interno / {currentItem.label}
              </p>
              <h1 className="truncate font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
                {currentItem.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void refresh()}
              disabled={loading}
              aria-label="Actualizar datos del panel"
              className="tactile-press inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RefreshCw className={cn('h-3.5 w-3.5', loading && 'animate-spin')} />
              <span className="hidden sm:inline">Actualizar</span>
            </button>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
