'use client';

import { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Plus,
  UserCheck,
  X,
} from 'lucide-react';
import { useAdminData } from './AdminDataContext';
import { Button } from '@/components/ui/Button';
import type { LeadRecord, LeadStage, LeadChannel, LeadPriority } from '@/types/platform';
import { cn } from '@/lib/utils';

// ── Kanban column definitions ───────────────────────────────────────────────
const KANBAN_STAGES: Array<{ stage: LeadStage; label: string; color: string }> = [
  { stage: 'nuevo', label: 'Nuevo', color: 'border-slate-400' },
  { stage: 'contactado', label: 'Contactado', color: 'border-blue-400' },
  { stage: 'propuesta', label: 'Propuesta', color: 'border-violet-400' },
  { stage: 'negociacion', label: 'Negociación', color: 'border-amber-400' },
  { stage: 'ganado', label: 'Cerrado ✓', color: 'border-emerald-400' },
  { stage: 'no_concretado', label: 'Perdido', color: 'border-red-400' },
];

const STAGE_ORDER = KANBAN_STAGES.map((s) => s.stage);

function daysAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  return Math.floor(diff / 86_400_000);
}

// ── New Lead Modal ──────────────────────────────────────────────────────────
interface NewLeadForm {
  name: string;
  organization: string;
  contact: string;
  interest: string;
  budgetRange: string;
  channel: LeadChannel;
  priority: LeadPriority;
}

const DEFAULT_FORM: NewLeadForm = {
  name: '',
  organization: '',
  contact: '',
  interest: '',
  budgetRange: '',
  channel: 'manual',
  priority: 'media',
};

function NewLeadModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (form: NewLeadForm) => Promise<void>;
}) {
  const [form, setForm] = useState<NewLeadForm>(DEFAULT_FORM);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const set = (k: keyof NewLeadForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim()) {
      setErr('Nombre y contacto son requeridos.');
      return;
    }
    setSaving(true);
    setErr(null);
    try {
      await onSave(form);
      onClose();
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'No se pudo crear el lead.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Crear nuevo lead"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold">
            Nuevo Lead
          </h2>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-lg p-1.5 hover:bg-[var(--bg-canvas)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          {[
            { key: 'name' as const, label: 'Nombre completo *', placeholder: 'Juan Pérez' },
            { key: 'organization' as const, label: 'Empresa', placeholder: 'Empresa S.A.' },
            { key: 'contact' as const, label: 'Email o WhatsApp *', placeholder: 'email@empresa.com' },
            { key: 'interest' as const, label: 'Interés / servicio', placeholder: 'Sitio web, automatización...' },
            { key: 'budgetRange' as const, label: 'Presupuesto estimado', placeholder: 'USD 500 – 1000' },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                {label}
              </label>
              <input
                type="text"
                value={form[key]}
                onChange={set(key)}
                placeholder={placeholder}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
              />
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Canal
              </label>
              <select
                value={form.channel}
                onChange={set('channel')}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
              >
                <option value="manual">Manual</option>
                <option value="formulario_web">Formulario web</option>
                <option value="chatbot_ia">Chatbot IA</option>
                <option value="whatsapp_ia">WhatsApp IA</option>
                <option value="pagos">Pagos</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Prioridad
              </label>
              <select
                value={form.priority}
                onChange={set('priority')}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
              >
                <option value="alta">Alta</option>
                <option value="media">Media</option>
                <option value="baja">Baja</option>
              </select>
            </div>
          </div>

          {err && (
            <p className="rounded-lg border border-red-400/40 bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-900/20 dark:text-red-300">
              {err}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" size="sm" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" size="sm" disabled={saving}>
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{saving ? 'Guardando...' : 'Crear Lead'}</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Lead Card ───────────────────────────────────────────────────────────────
function LeadCard({
  lead,
  onMove,
  onConvert,
  busy,
}: {
  lead: LeadRecord;
  onMove: (dir: 'prev' | 'next') => void;
  onConvert: () => void;
  busy: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const days = daysAgo(lead.updatedAt);
  const idx = STAGE_ORDER.indexOf(lead.stage);
  const canNext = idx < STAGE_ORDER.length - 1;
  const canPrev = idx > 0;

  const priorityColors: Record<string, string> = {
    alta: 'bg-red-500/15 text-red-600 dark:text-red-300',
    media: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
    baja: 'bg-slate-500/15 text-slate-500',
  };

  return (
    <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <button
            onClick={() => setExpanded((p) => !p)}
            className="text-left font-medium text-[var(--text-primary)] hover:underline"
          >
            {lead.name}
          </button>
          {lead.organization && (
            <p className="truncate text-[var(--text-muted)]">{lead.organization}</p>
          )}
        </div>
        <span
          className={cn(
            'shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium',
            priorityColors[lead.priority] ?? priorityColors.media
          )}
        >
          {lead.priority}
        </span>
      </div>

      {/* Meta */}
      <p className="mt-1 truncate text-[var(--text-muted)]">{lead.contact}</p>
      {lead.interest && (
        <p className="mt-0.5 truncate text-[var(--text-secondary)]">{lead.interest}</p>
      )}
      <p className="mt-0.5 text-[var(--text-muted)]">
        {lead.budgetRange || '—'} · {days}d en etapa
      </p>

      {/* Expanded detail */}
      {expanded && (
        <div className="mt-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-primary)]">
          <p className="leading-relaxed">{lead.summary}</p>
          {lead.activities.slice(0, 3).map((a) => (
            <p key={a.id} className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
              [{a.at.slice(0, 16).replace('T', ' ')}] {a.actor}: {a.summary}
            </p>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="mt-2 flex items-center gap-1.5">
        {canPrev && (
          <button
            disabled={busy}
            onClick={onMove.bind(null, 'prev')}
            aria-label="Etapa anterior"
            className="flex h-6 w-6 items-center justify-center rounded border border-[var(--border-subtle)] hover:border-[var(--accent-tech)] disabled:opacity-50"
          >
            <ArrowLeft className="h-3 w-3" />
          </button>
        )}
        {canNext && (
          <button
            disabled={busy}
            onClick={onMove.bind(null, 'next')}
            aria-label="Siguiente etapa"
            className="flex h-6 w-6 items-center justify-center rounded border border-[var(--border-subtle)] hover:border-[var(--accent-tech)] disabled:opacity-50"
          >
            <ArrowRight className="h-3 w-3" />
          </button>
        )}
        {!lead.convertedClientId && lead.stage === 'ganado' && (
          <button
            disabled={busy}
            onClick={onConvert}
            className="ml-auto inline-flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-600 hover:bg-emerald-500/20 dark:text-emerald-300 disabled:opacity-50"
          >
            <UserCheck className="h-3 w-3" />
            Cliente
          </button>
        )}
        {lead.convertedClientId && (
          <span className="ml-auto inline-flex items-center gap-1 text-[10px] text-emerald-500">
            <CheckCircle2 className="h-3 w-3" />
            Cliente
          </span>
        )}
      </div>
    </article>
  );
}

// ── Main Kanban component ────────────────────────────────────────────────────
export function LeadsKanban() {
  const { data, mutate } = useAdminData();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [showNewLead, setShowNewLead] = useState(false);

  if (!data) return null;

  const handleMove = async (lead: LeadRecord, dir: 'prev' | 'next') => {
    const idx = STAGE_ORDER.indexOf(lead.stage);
    const nextStage = STAGE_ORDER[dir === 'next' ? idx + 1 : idx - 1];
    if (!nextStage) return;
    setBusyId(lead.id);
    await mutate('PATCH', { resource: 'lead', id: lead.id, stage: nextStage });
    setBusyId(null);
  };

  const handleConvert = async (lead: LeadRecord) => {
    setBusyId(lead.id);
    await mutate('PATCH', { resource: 'lead', id: lead.id, convertToClient: true });
    setBusyId(null);
  };

  const handleNewLead = async (form: NewLeadForm) => {
    const res = await mutate('POST', {
      resource: 'lead',
      name: form.name,
      organization: form.organization,
      contact: form.contact,
      interest: form.interest,
      budgetRange: form.budgetRange,
      channel: form.channel,
      priority: form.priority,
    });
    if (!res.ok) {
      throw new Error(res.error ?? 'No se pudo crear el lead.');
    }
  };

  const leadsByStage = (stage: LeadStage) =>
    data.leads.filter((l) => l.stage === stage);

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Pipeline Kanban
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            {data.leads.length} leads en total · haz clic en un nombre para ver el detalle
          </p>
        </div>
        <Button size="sm" onClick={() => setShowNewLead(true)}>
          <Plus className="h-3.5 w-3.5" />
          <span>Nuevo Lead</span>
        </Button>
      </div>

      {/* Board */}
      <div className="flex gap-3 overflow-x-auto pb-4">
        {KANBAN_STAGES.map(({ stage, label, color }) => {
          const cards = leadsByStage(stage);
          return (
            <div
              key={stage}
              className="flex w-56 shrink-0 flex-col gap-2"
            >
              {/* Column header */}
              <div
                className={cn(
                  'flex items-center justify-between rounded-xl border-t-2 border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2',
                  color
                )}
              >
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {label}
                </span>
                <span className="rounded-full bg-[var(--bg-canvas)] px-1.5 py-0.5 text-[10px] font-mono text-[var(--text-muted)]">
                  {cards.length}
                </span>
              </div>

              {/* Cards */}
              <div className="flex flex-col gap-2 min-h-[120px]">
                {cards.length === 0 ? (
                  <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-[var(--border-subtle)] py-6">
                    <p className="text-[10px] text-[var(--text-muted)]">Sin leads</p>
                  </div>
                ) : (
                  cards.map((lead) => (
                    <LeadCard
                      key={lead.id}
                      lead={lead}
                      busy={busyId === lead.id}
                      onMove={(dir) => void handleMove(lead, dir)}
                      onConvert={() => void handleConvert(lead)}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showNewLead && (
        <NewLeadModal
          onClose={() => setShowNewLead(false)}
          onSave={handleNewLead}
        />
      )}
    </div>
  );
}
