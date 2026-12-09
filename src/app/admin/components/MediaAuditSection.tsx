'use client';

import { useState, type FormEvent } from 'react';
import { ImageIcon, KeyRound, Plus, ShieldCheck } from 'lucide-react';
import { useAdminData } from './AdminDataContext';
import { Button } from '@/components/ui/Button';

const ENV_VARS_CHECKLIST = [
  { name: 'GEMINI_* / NVIDIA_* / XAI_* / GROK_*', scope: 'Pool de IA para Chatbot, Formulario y WhatsApp' },
  { name: 'FIREBASE_SERVICE_ACCOUNT_JSON', scope: 'Firebase Admin SDK; solo servidor, nunca publicar' },
  { name: 'NEXT_PUBLIC_FIREBASE_API_KEY / AUTH_DOMAIN / PROJECT_ID / STORAGE_BUCKET / MESSAGING_SENDER_ID / APP_ID', scope: 'Configuración pública de la app Firebase Web' },
  { name: 'PAYPHONE_TOKEN / PAYPHONE_STORE_ID', scope: 'Pasarela tarjetas Ecuador (PayPhone)' },
  { name: 'STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET', scope: 'Pasarela tarjetas Internacional (Stripe)' },
  {
    name: 'WHATSAPP_VERIFY_TOKEN / WHATSAPP_APP_SECRET / WHATSAPP_ACCESS_TOKEN / WHATSAPP_PHONE_NUMBER_ID',
    scope: 'Webhook oficial de WhatsApp Business Cloud API',
  },
];

export function MediaAuditSection() {
  const { data, mutate } = useAdminData();
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('/images/brand/sinergia-icon.png');
  const [altText, setAltText] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!data) return null;

  const handleAddMedia = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);
    const res = await mutate('POST', {
      resource: 'media',
      title,
      url,
      altText,
      type: 'image',
    });
    if (!res.ok) {
      setFeedback(res.error ?? 'No se pudo registrar el activo multimedia.');
      return;
    }
    setTitle('');
    setAltText('');
  };

  return (
    <div className="space-y-6">
      {/* Catalogo de medios */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleAddMedia}
          className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3"
        >
          <div className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-[var(--accent-tech)]" />
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
              Registrar activo en Media Library
            </h2>
          </div>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título del recurso"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <input
            type="text"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="/images/... o https://..."
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-mono"
          />
          <input
            type="text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Texto alternativo accesible (alt)"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          {feedback && (
            <p className="text-xs text-red-600 dark:text-red-300">{feedback}</p>
          )}
          <Button type="submit" size="sm">
            <Plus className="h-3.5 w-3.5" />
            <span>Agregar activo</span>
          </Button>
        </form>

        <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Activos registrados ({data.mediaAssets.length})
          </h2>
          {data.mediaAssets.length === 0 ? (
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Sin activos personalizados registrados aún.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {data.mediaAssets.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{item.title}</p>
                    <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                      {item.url}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-[var(--accent-energy)]">
                    {item.reviewStatus}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Variables de entorno requeridas (solo nombres, nunca valores) */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-[var(--accent-ai)]" />
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Checklist de variables de entorno
          </h2>
        </div>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Aquí solo se listan nombres, nunca valores. La clave Admin es privada; la configuración NEXT_PUBLIC es visible en el navegador.
        </p>
        <div className="mt-3 divide-y divide-[var(--border-subtle)] text-xs">
          {ENV_VARS_CHECKLIST.map((row) => (
            <div key={row.name} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <code className="font-mono text-[var(--accent-tech)]">{row.name}</code>
              <span className="text-[var(--text-secondary)]">{row.scope}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Matriz RBAC */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[var(--accent-energy)]" />
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Matriz RBAC server-side
          </h2>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
          {Object.entries(data.roleMatrix).map(([role, perms]) => (
            <div
              key={role}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs"
            >
              <p className="font-mono font-semibold uppercase text-[var(--accent-tech)]">{role}</p>
              <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                {(perms ?? []).join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AuditLog solo lectura */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
          Registro de auditoría inmutable ({data.auditLogs.length})
        </h2>
        <div className="mt-3 max-h-80 space-y-1.5 overflow-y-auto font-mono text-[11px]">
          {data.auditLogs.length === 0 ? (
            <p className="text-[var(--text-muted)]">Sin eventos registrados aún.</p>
          ) : (
            data.auditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-[var(--text-secondary)]"
              >
                <span className="text-[var(--text-muted)]">[{log.at.slice(0, 19).replace('T', ' ')}]</span>{' '}
                <strong className="text-[var(--text-primary)]">{log.action}</strong> · actor: {log.actor} ({log.role}) · entidad: {log.entity}/{log.entityId}
                {log.detail ? ` · ${log.detail}` : ''}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
