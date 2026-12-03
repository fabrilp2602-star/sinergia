'use client';

import { useState } from 'react';
import type { CapabilityDemoType } from '@/types/content';
import { cn } from '@/lib/utils';

export function CapabilityMicroDemo({ type }: { type: CapabilityDemoType }) {
  if (type === 'web-preview') return <WebViewportDemo />;
  if (type === 'automation-pipeline') return <AutomationPipelineDemo />;
  if (type === 'software-schema') return <SoftwareSchemaDemo />;
  if (type === 'ai-triage') return <AiTriageDemo />;
  if (type === 'ux-system') return <UxSystemDemo />;
  return <IntegrationHubDemo />;
}

function WebViewportDemo() {
  const [mode, setMode] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Vista adaptable
        </span>
        <div className="flex items-center gap-1 rounded-md bg-[var(--bg-surface-muted)] p-0.5">
          <button
            type="button"
            onClick={() => setMode('desktop')}
            className={cn(
              'rounded px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer',
              mode === 'desktop'
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            )}
          >
            Escritorio
          </button>
          <button
            type="button"
            onClick={() => setMode('mobile')}
            className={cn(
              'rounded px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer',
              mode === 'mobile'
                ? 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            )}
          >
            Móvil
          </button>
        </div>
      </div>

      <div className="mt-3 flex justify-center">
        <div
          className={cn(
            'rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 transition-all duration-200',
            mode === 'desktop' ? 'w-full' : 'w-44'
          )}
        >
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
            <span className="h-2 w-12 rounded-xs bg-[var(--accent-tech)]/70" />
            <span className="h-2 w-6 rounded-xs bg-[var(--border-strong)]" />
          </div>
          <div
            className={cn(
              'mt-2.5 grid gap-2',
              mode === 'desktop' ? 'grid-cols-3' : 'grid-cols-1'
            )}
          >
            <div className={cn('space-y-1.5', mode === 'desktop' && 'col-span-2')}>
              <div className="h-2.5 w-4/5 rounded-xs bg-[var(--text-primary)]/75" />
              <div className="h-2 w-3/5 rounded-xs bg-[var(--text-muted)]/40" />
              <div className="mt-2 h-5 w-20 rounded-xs bg-[var(--accent-tech)]/25" />
            </div>
            <div className="h-12 rounded-xs border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function AutomationPipelineDemo() {
  const [step, setStep] = useState<number>(2);
  const steps = ['Disparador', 'Validación', 'Acción'];

  return (
    <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Secuencia operativa
        </span>
        <button
          type="button"
          onClick={() => setStep((prev) => (prev + 1) % steps.length)}
          className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
        >
          Avanzar etapa
        </button>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {steps.map((label, idx) => {
          const active = idx <= step;
          return (
            <div
              key={label}
              className={cn(
                'rounded-md border px-2 py-2 text-center font-mono text-[11px] transition-colors',
                active
                  ? 'border-[var(--accent-energy)] bg-[var(--accent-energy-soft)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
              )}
            >
              {label}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SoftwareSchemaDemo() {
  const [moduleId, setModuleId] = useState<'roles' | 'flujos' | 'reportes'>('roles');
  const notes: Record<'roles' | 'flujos' | 'reportes', string> = {
    roles: 'Permisos por perfil sin mezclar accesos administrativos y operativos.',
    flujos: 'Estados validados para cada solicitud o registro interno.',
    reportes: 'Exportación y lectura estructurada para seguimiento semanal.',
  };

  return (
    <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
      <div className="flex flex-wrap gap-1.5">
        {(['roles', 'flujos', 'reportes'] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setModuleId(id)}
            className={cn(
              'rounded-md border px-2.5 py-1 font-mono text-[11px] capitalize transition-colors cursor-pointer',
              moduleId === id
                ? 'border-[var(--accent-tech)] bg-[var(--accent-tech-soft)] text-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            )}
          >
            {id}
          </button>
        ))}
      </div>
      <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
        {notes[moduleId]}
      </p>
    </div>
  );
}

function AiTriageDemo() {
  const [sample, setSample] = useState<0 | 1>(0);
  const samples = [
    {
      label: 'Consulta comercial',
      input: '“Necesitamos conectar el formulario web con el seguimiento interno.”',
      category: 'Automatización + Integración',
      action: 'Proponer diagnóstico de flujo y mapeo de campos.',
    },
    {
      label: 'Solicitud de inicio',
      input: '“Queremos validar un servicio nuevo con una página clara.”',
      category: 'Presencia inicial (desde USD 50)',
      action: 'Revisar alcance inicial y materiales disponibles.',
    },
  ];

  const current = samples[sample];

  return (
    <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Clasificación asistida (ejemplo)
        </span>
        <div className="flex gap-1">
          {samples.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setSample(idx as 0 | 1)}
              className={cn(
                'rounded px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer',
                sample === idx
                  ? 'bg-[var(--accent-ai-soft)] text-[var(--text-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              )}
            >
              Caso {idx + 1}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2.5 text-xs italic text-[var(--text-secondary)]">
        {current.input}
      </p>
      <div className="mt-2.5 border-t border-[var(--border-subtle)] pt-2 font-mono text-[11px]">
        <p className="text-[var(--accent-ai)]">Ruta sugerida: {current.category}</p>
        <p className="mt-0.5 text-[var(--text-secondary)]">{current.action}</p>
      </div>
    </div>
  );
}

function UxSystemDemo() {
  const [compact, setCompact] = useState(false);

  return (
    <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Tokens de interfaz
        </span>
        <button
          type="button"
          onClick={() => setCompact((v) => !v)}
          className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] cursor-pointer"
        >
          {compact ? 'Cambiar a editorial' : 'Cambiar a compacto'}
        </button>
      </div>
      <div
        className={cn(
          'mt-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-150',
          compact ? 'p-2.5' : 'p-4'
        )}
      >
        <p className="text-xs font-semibold text-[var(--text-primary)]">
          Componente reutilizable
        </p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Contraste verificado y espaciado coherente en modo claro y oscuro.
        </p>
      </div>
    </div>
  );
}

function IntegrationHubDemo() {
  const [selected, setSelected] = useState<string[]>(['Formularios', 'Base de datos']);
  const sources = ['Formularios', 'Base de datos', 'Notificaciones'];

  const toggleSource = (name: string) => {
    setSelected((prev) =>
      prev.includes(name)
        ? prev.length > 1
          ? prev.filter((item) => item !== name)
          : prev
        : [...prev, name]
    );
  };

  return (
    <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Fuentes sincronizadas ({selected.length}/3)
        </span>
        <div className="flex flex-wrap gap-1.5">
          {sources.map((src) => {
            const active = selected.includes(src);
            return (
              <button
                key={src}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSource(src)}
                className={cn(
                  'rounded-md border px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer',
                  active
                    ? 'border-[var(--accent-energy)] bg-[var(--accent-energy-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                )}
              >
                {src}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-2.5 font-mono text-[11px] text-[var(--text-secondary)]">
        Vista unificada activa: {selected.join(' + ')}
      </p>
    </div>
  );
}
