'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Clock,
  CreditCard,
  Landmark,
  MessageSquare,
  Plus,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { useAdminData } from './AdminDataContext';
import { cn } from '@/lib/utils';
import { RevenueChart } from './RevenueChart';

export function AdminDashboard() {
  const { data, loading, error } = useAdminData();

  if (loading && !data) {
    return <p className="text-sm text-[var(--text-secondary)]">Cargando métricas reales...</p>;
  }
  if (error && !data) {
    return (
      <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-300">
        {error}
      </div>
    );
  }
  if (!data) return null;

  const { metrics, integrations, leads, payments, quotes, auditLogs } = data;

  // ── Computed KPIs ──────────────────────────────────────────────────────────
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const leadsThisMonth = leads.filter((l) => l.createdAt >= monthStart).length;

  const pipelineTotal = quotes
    .filter((q) => q.status === 'enviada' || q.status === 'borrador')
    .reduce((sum, q) => sum + (q.totalUsd ?? 0), 0);

  const wonLeads = leads.filter((l) => l.stage === 'ganado').length;
  const totalLeadsWithOutcome = leads.filter(
    (l) => l.stage === 'ganado' || l.stage === 'no_concretado'
  ).length;
  const conversionRate =
    totalLeadsWithOutcome > 0
      ? Math.round((wonLeads / totalLeadsWithOutcome) * 100)
      : 0;

  // ── KPI rows ───────────────────────────────────────────────────────────────
  const kpis = [
    {
      label: 'Leads nuevos (mes)',
      value: String(leadsThisMonth),
      icon: Users,
      accent: 'text-[var(--accent-tech)]',
    },
    {
      label: 'Clientes activos',
      value: String(metrics.totalClients),
      icon: Briefcase,
      accent: 'text-[var(--accent-ai)]',
    },
    {
      label: 'Proyectos en curso',
      value: String(metrics.activeProjects),
      icon: Clock,
      accent: 'text-[var(--accent-tech)]',
    },
    {
      label: 'Ingresos verificados',
      value: `USD ${metrics.verifiedRevenueUsd.toFixed(0)}`,
      icon: CheckCircle2,
      accent: 'text-emerald-500',
    },
    {
      label: 'Pipeline abierto',
      value: `USD ${pipelineTotal.toFixed(0)}`,
      icon: TrendingUp,
      accent: 'text-[var(--accent-energy)]',
    },
    {
      label: 'Tasa conversión',
      value: `${conversionRate}%`,
      icon: Zap,
      accent: 'text-amber-500',
    },
  ];

  // ── Integration status ─────────────────────────────────────────────────────
  const payphoneStatus = integrations.gateways.find((g) => g.provider === 'payphone');
  const stripeStatus = integrations.gateways.find((g) => g.provider === 'stripe');

  const statusItems = [
    {
      name: 'IA (Gemini + NVIDIA + Grok)',
      ready: integrations.aiConfigured,
      detail: integrations.aiConfigured
        ? 'Pool de IA activo en servidor'
        : 'Requiere claves de IA en Secrets',
    },
    {
      name: 'WhatsApp Business Cloud API',
      ready: integrations.whatsappConfigured,
      detail: integrations.whatsappConfigured
        ? 'Webhook HMAC-SHA256 activo'
        : 'Pendiente WHATSAPP_* (simulador CRM disponible)',
    },
    {
      name: 'Banco del Pichincha · Cuenta 2204511945',
      ready: true,
      detail: 'Activo · Verificación manual en /admin/pagos',
    },
    {
      name: 'PayPhone (Tarjetas Ecuador)',
      ready: Boolean(payphoneStatus?.configured),
      detail: payphoneStatus?.configured
        ? 'Checkout activo'
        : 'Requiere PAYPHONE_TOKEN y PAYPHONE_STORE_ID',
    },
    {
      name: 'Stripe Checkout (Internacional)',
      ready: Boolean(stripeStatus?.configured),
      detail: stripeStatus?.configured
        ? 'Checkout + webhook firmado activos'
        : 'Requiere STRIPE_SECRET_KEY y STRIPE_WEBHOOK_SECRET',
    },
  ];

  // ── Activity feed (last 5 audit logs) ────────────────────────────────────
  const recentActivity = auditLogs.slice(0, 5);

  // ── Pending transfers ─────────────────────────────────────────────────────
  const pendingTransfers = payments.filter((p) => p.status === 'pendiente_verificacion');

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="glass-panel rounded-2xl border border-[var(--border-subtle)] p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-medium text-[var(--text-secondary)] leading-tight">
                  {item.label}
                </p>
                <Icon className={cn('h-3.5 w-3.5 shrink-0', item.accent)} aria-hidden="true" />
              </div>
              <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text-primary)]">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Revenue chart + Activity feed */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Ingresos verificados — últimos 6 meses
          </h2>
          <div className="mt-4">
            <RevenueChart payments={payments} />
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Actividad reciente
          </h2>
          {recentActivity.length === 0 ? (
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              No hay actividad registrada aún.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {recentActivity.map((log) => (
                <div
                  key={log.id}
                  className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
                >
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-tech)] mt-1.5" />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[var(--text-primary)]">
                      {log.action}
                    </p>
                    <p className="text-[var(--text-muted)]">
                      {log.at ? new Date(log.at).toLocaleString('es-EC', { dateStyle: 'short', timeStyle: 'short' }) : ''}
                      {log.actor ? ` · ${log.actor}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Estado de integraciones + Cola operativa */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
              Estado de integraciones
            </h2>
            <Bot className="h-4 w-4 text-[var(--accent-tech)]" aria-hidden="true" />
          </div>
          <div className="mt-4 divide-y divide-[var(--border-subtle)]">
            {statusItems.map((item) => (
              <div key={item.name} className="flex items-start justify-between gap-3 py-3 text-xs">
                <div>
                  <p className="font-medium text-[var(--text-primary)]">{item.name}</p>
                  <p className="mt-0.5 text-[var(--text-muted)]">{item.detail}</p>
                </div>
                <span
                  className={cn(
                    'shrink-0 rounded border px-2 py-0.5 font-mono text-[11px]',
                    item.ready
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                      : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                  )}
                >
                  {item.ready ? 'Operativo' : 'Pendiente'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
                Transferencias pendientes ({pendingTransfers.length})
              </h2>
              <Link
                href="/admin/pagos"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-tech)] hover:underline"
              >
                <span>Ver pagos</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {pendingTransfers.length === 0 ? (
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                No hay comprobantes bancarios pendientes.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {pendingTransfers.slice(0, 4).map((pay) => (
                  <div
                    key={pay.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-[var(--text-primary)]">
                        {pay.customerName} · {pay.reference}
                      </p>
                      <p className="truncate text-[var(--text-muted)]">
                        Comprobante #{pay.bankReceiptNumber ?? 'N/A'}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono font-semibold text-amber-600 dark:text-amber-300">
                      USD {pay.amountUsd.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
                Últimos leads ({leads.length})
              </h2>
              <Link
                href="/admin/crm"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-tech)] hover:underline"
              >
                <span>Abrir CRM</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {leads.length === 0 ? (
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                Aún no hay leads. Se registran desde /contacto, Chatbot IA o WhatsApp IA.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {leads.slice(0, 4).map((lead) => (
                  <div
                    key={lead.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-[var(--text-primary)]">{lead.name}</p>
                      <p className="truncate text-[var(--text-muted)]">
                        {lead.channel} · {lead.interest}
                      </p>
                    </div>
                    <span className="shrink-0 rounded border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[11px]">
                      {lead.stage}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Accesos rápidos */}
      <div className="flex flex-wrap gap-3">
        <Link
          href="/admin/crm?action=new-lead"
          className="tactile-press inline-flex items-center gap-2 rounded-lg border border-[var(--accent-tech)]/50 bg-[var(--accent-tech-soft)] px-4 py-2 text-xs font-medium text-[var(--accent-tech)] hover:bg-[var(--accent-tech)]/20"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo Lead</span>
        </Link>
        <Link
          href="/admin/pagos?action=new-quote"
          className="tactile-press inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium hover:border-[var(--accent-energy)]"
        >
          <CreditCard className="h-3.5 w-3.5 text-[var(--accent-energy)]" />
          <span>Nueva Cotización</span>
        </Link>
        <Link
          href="/admin/operaciones"
          className="tactile-press inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium hover:border-[var(--accent-ai)]"
        >
          <Landmark className="h-3.5 w-3.5 text-[var(--accent-ai)]" />
          <span>Nuevo Proyecto</span>
        </Link>
        <Link
          href="/admin/crm"
          className="tactile-press inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium hover:border-[var(--accent-tech)]"
        >
          <Users className="h-3.5 w-3.5 text-[var(--accent-tech)]" />
          <span>Pipeline CRM</span>
        </Link>
        <Link
          href="/admin/pagos"
          className="tactile-press inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium hover:border-[var(--accent-energy)]"
        >
          <MessageSquare className="h-3.5 w-3.5 text-[var(--accent-energy)]" />
          <span>Verificar Pagos</span>
        </Link>
      </div>
    </div>
  );
}
