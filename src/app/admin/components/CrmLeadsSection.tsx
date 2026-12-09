'use client';

import { useState, type FormEvent } from 'react';
import { Bot, CheckCircle2, Loader2, MessageSquare, Send, UserCheck } from 'lucide-react';
import { useAdminData } from './AdminDataContext';
import { Button } from '@/components/ui/Button';
import type { LeadChannel, LeadStage } from '@/types/platform';

const STAGES: LeadStage[] = [
  'nuevo',
  'contactado',
  'calificado',
  'propuesta',
  'negociacion',
  'ganado',
  'no_concretado',
  'archivado',
];

const CHANNELS: Array<{ value: 'all' | LeadChannel; label: string }> = [
  { value: 'all', label: 'Todos los canales' },
  { value: 'formulario_web', label: 'Formulario web' },
  { value: 'chatbot_ia', label: 'Chatbot IA' },
  { value: 'whatsapp_ia', label: 'WhatsApp IA' },
  { value: 'pagos', label: 'Pagos / Transferencias' },
];

export function CrmLeadsSection() {
  const { data, mutate } = useAdminData();
  const [channelFilter, setChannelFilter] = useState<'all' | LeadChannel>('all');
  const [stageFilter, setStageFilter] = useState<'all' | LeadStage>('all');
  const [noteByLead, setNoteByLead] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // Consola de prueba WhatsApp IA
  const [waPhone, setWaPhone] = useState('+593999000111');
  const [waName, setWaName] = useState('Cliente prueba WhatsApp');
  const [waMessage, setWaMessage] = useState(
    'Hola, quiero información sobre la página web desde USD 50 y cómo transferir al Banco del Pichincha.'
  );
  const [waLoading, setWaLoading] = useState(false);
  const [waReply, setWaReply] = useState<string | null>(null);
  const [waError, setWaError] = useState<string | null>(null);

  if (!data) return null;

  const filteredLeads = data.leads.filter((lead) => {
    if (channelFilter !== 'all' && lead.channel !== channelFilter) return false;
    if (stageFilter !== 'all' && lead.stage !== stageFilter) return false;
    return true;
  });
  const contactEvents = data.auditLogs.filter((log) => log.entity === 'contact_event').slice(0, 40);

  const handleLeadUpdate = async (
    leadId: string,
    payload: { stage?: LeadStage; note?: string; convertToClient?: boolean }
  ) => {
    setBusyId(leadId);
    setActionMsg(null);
    const res = await mutate('PATCH', { resource: 'lead', id: leadId, ...payload });
    setBusyId(null);
    if (!res.ok) {
      setActionMsg(res.error ?? 'No se pudo actualizar el lead.');
    } else if (payload.note) {
      setNoteByLead((prev) => ({ ...prev, [leadId]: '' }));
    }
  };

  const handleWhatsAppTest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setWaError(null);
    setWaReply(null);
    setWaLoading(true);
    const res = await mutate('POST', {
      resource: 'whatsapp_test',
      phone: waPhone,
      senderName: waName,
      message: waMessage,
    });
    setWaLoading(false);
    if (!res.ok) {
      setWaError(res.error ?? 'Error al probar WhatsApp IA.');
      return;
    }
    setWaReply(typeof res.raw?.aiReply === 'string' ? res.raw.aiReply : 'Respuesta registrada.');
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">Clics de contacto recientes</h2>
          <span className="text-xs text-[var(--text-muted)]">{contactEvents.length} eventos · con cookies aceptadas</span>
        </div>
        {contactEvents.length === 0 ? (
          <p className="mt-3 text-sm text-[var(--text-muted)]">Aún no hay clics registrados. Se mostrarán aquí después de aceptar las cookies y usar un canal de contacto.</p>
        ) : (
          <div className="mt-3 max-h-64 space-y-1.5 overflow-y-auto font-mono text-[11px]">
            {contactEvents.map((event) => (
              <div key={event.id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-[var(--text-secondary)]">
                <span className="text-[var(--text-muted)]">[{event.at.slice(0, 19).replace('T', ' ')}]</span>{' '}
                <strong className="text-[var(--text-primary)]">{event.action.replace('contact.', '')}</strong>
                {event.detail ? ` · ${event.detail}` : ''}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Filtros del pipeline */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filtrar por canal"
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value as 'all' | LeadChannel)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)]"
          >
            {CHANNELS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por etapa"
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as 'all' | LeadStage)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)]"
          >
            <option value="all">Todas las etapas</option>
            {STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <p className="font-mono text-xs text-[var(--text-muted)]">
          Mostrando {filteredLeads.length} de {data.leads.length} leads
        </p>
      </div>

      {actionMsg && (
        <div role="alert" className="fixed inset-x-4 top-20 z-40 rounded-xl border border-red-500/40 bg-[var(--bg-surface)] px-4 py-2.5 text-xs text-red-600 shadow-xl dark:text-red-300 lg:left-[17rem]">
          {actionMsg}
        </div>
      )}

      {/* Lista de Leads */}
      {filteredLeads.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
          No hay leads que coincidan con este filtro. Puedes probar el formulario en <code>/contacto</code>, el Chatbot IA flotante o la consola de prueba WhatsApp IA debajo.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredLeads.map((lead) => (
            <article
              key={lead.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
                      {lead.name}
                    </h2>
                    <span className="rounded border border-[var(--accent-tech)]/30 bg-[var(--accent-tech-soft)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent-tech)]">
                      {lead.channel}
                    </span>
                    <span className="rounded border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      prioridad: {lead.priority}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {lead.contact}
                    {lead.organization ? ` · ${lead.organization}` : ''} · {lead.interest} ({lead.budgetRange})
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label={`Cambiar etapa de ${lead.name}`}
                    value={lead.stage}
                    disabled={busyId === lead.id}
                    onChange={(e) =>
                      void handleLeadUpdate(lead.id, { stage: e.target.value as LeadStage })
                    }
                    className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-medium"
                  >
                    {STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  {lead.convertedClientId ? (
                    <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 font-mono text-xs text-emerald-600 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Cliente</span>
                    </span>
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      disabled={busyId === lead.id}
                      onClick={() => void handleLeadUpdate(lead.id, { convertToClient: true })}
                    >
                      <UserCheck className="h-3.5 w-3.5" />
                      <span>Convertir a Cliente</span>
                    </Button>
                  )}
                </div>
              </div>

              <p className="mt-3 rounded-lg bg-[var(--bg-canvas)] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                {lead.summary}
              </p>

              {lead.aiAssessment && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-ai)]/30 bg-[var(--accent-ai-soft)] px-3 py-1.5 text-xs text-[var(--text-primary)]">
                  <Bot className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ai)]" />
                  <span>Triaje IA: {lead.aiAssessment}</span>
                </p>
              )}

              {/* Nota rapida */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={noteByLead[lead.id] ?? ''}
                  onChange={(e) =>
                    setNoteByLead((prev) => ({ ...prev, [lead.id]: e.target.value }))
                  }
                  placeholder="Agregar nota interna o seguimiento..."
                  className="flex-1 min-w-[200px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs"
                />
                <Button
                  type="button"
                  size="sm"
                  disabled={busyId === lead.id || !(noteByLead[lead.id] ?? '').trim()}
                  onClick={() =>
                    void handleLeadUpdate(lead.id, { note: noteByLead[lead.id] })
                  }
                >
                  Guardar nota
                </Button>
              </div>

              {/* Ultimas actividades */}
              {lead.activities.length > 0 && (
                <div className="mt-3 border-t border-[var(--border-subtle)] pt-2.5 space-y-1">
                  {lead.activities.slice(0, 3).map((act) => (
                    <p key={act.id} className="font-mono text-[11px] text-[var(--text-muted)]">
                      [{act.at.slice(0, 16).replace('T', ' ')}] {act.actor}: {act.summary}
                    </p>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Consola de prueba WhatsApp IA */}
      <section className="glass-panel rounded-2xl border border-[var(--border-strong)] p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-energy)]">
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>Consola de Prueba · WhatsApp Business IA + CRM</span>
        </div>
        <h2 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold">
          Probar atención automática de WhatsApp con Gemini IA
        </h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Simula un mensaje entrante de WhatsApp: ejecuta la misma respuesta Gemini IA del webhook <code>/api/webhooks/whatsapp</code> y registra el lead y conversación en el CRM.
        </p>

        <form onSubmit={handleWhatsAppTest} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={waName}
            onChange={(e) => setWaName(e.target.value)}
            placeholder="Nombre remitente"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <input
            type="text"
            value={waPhone}
            onChange={(e) => setWaPhone(e.target.value)}
            placeholder="+593999000111"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <textarea
            rows={2}
            value={waMessage}
            onChange={(e) => setWaMessage(e.target.value)}
            placeholder="Mensaje entrante de WhatsApp..."
            className="sm:col-span-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <div className="sm:col-span-2 flex justify-end">
            <Button type="submit" size="sm" disabled={waLoading}>
              {waLoading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>{waLoading ? 'Generando respuesta IA...' : 'Ejecutar prueba WhatsApp IA'}</span>
            </Button>
          </div>
        </form>

        {waError && (
          <p className="mt-3 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
            {waError}
          </p>
        )}
        {waReply && (
          <div className="mt-3 rounded-lg border border-[var(--accent-energy)]/40 bg-[var(--accent-energy-soft)] p-3 text-xs leading-relaxed whitespace-pre-wrap text-[var(--text-primary)]">
            <p className="font-mono text-[11px] font-medium text-[var(--accent-energy)]">
              Respuesta generada para WhatsApp y guardada en CRM:
            </p>
            <p className="mt-1">{waReply}</p>
          </div>
        )}
      </section>
    </div>
  );
}
