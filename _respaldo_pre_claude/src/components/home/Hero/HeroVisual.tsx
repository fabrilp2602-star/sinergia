'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Play, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

type ScenarioId = 'web' | 'automatizacion' | 'plataforma';
type RunPhase = 'idle' | 'entrada' | 'motor' | 'salida';

interface ScenarioSpec {
  id: ScenarioId;
  tabLabel: string;
  inputTitle: string;
  inputPayload: string;
  engineTitle: string;
  engineSteps: string[];
  outputTitle: string;
  outputSummary: string;
  outputDeliverables: string[];
}

const SCENARIOS: Record<ScenarioId, ScenarioSpec> = {
  web: {
    id: 'web',
    tabLabel: 'Sitio web',
    inputTitle: 'Entrada · Propuesta y objetivos',
    inputPayload: 'Servicio definido, público claro y necesidad de captar consultas.',
    engineTitle: 'Arquitectura SinergIA',
    engineSteps: ['Jerarquía editorial', 'Diseño responsive', 'SEO y accesibilidad'],
    outputTitle: 'Salida · Experiencia web lista',
    outputSummary: 'Sitio rápido, claro y preparado para escalar nuevas secciones.',
    outputDeliverables: ['Landing o multipágina', 'Formulario validado', 'Base modular'],
  },
  automatizacion: {
    id: 'automatizacion',
    tabLabel: 'Automatización',
    inputTitle: 'Entrada · Evento operativo',
    inputPayload: 'Nueva solicitud registrada con datos que hoy se copian a mano.',
    engineTitle: 'Orquestación e IA aplicada',
    engineSteps: ['Validación de campos', 'Clasificación asistida', 'Enrutamiento seguro'],
    outputTitle: 'Salida · Flujo automatizado',
    outputSummary: 'Registro estructurado, notificación al responsable y trazabilidad.',
    outputDeliverables: ['Reglas claras', 'Control de errores', 'Registro auditable'],
  },
  plataforma: {
    id: 'plataforma',
    tabLabel: 'Plataforma',
    inputTitle: 'Entrada · Operación compleja',
    inputPayload: 'Equipo interno que necesita gestionar procesos, estados y reportes.',
    engineTitle: 'Ingeniería de producto',
    engineSteps: ['Modelo de datos', 'Interfaz por roles', 'Integración API'],
    outputTitle: 'Salida · Sistema a medida',
    outputSummary: 'Aplicación web propia diseñada sobre la lógica real del negocio.',
    outputDeliverables: ['Panel operativo', 'Flujos conectados', 'Evolución por fases'],
  },
};

const SCENARIO_ORDER: ScenarioId[] = ['web', 'automatizacion', 'plataforma'];

export function HeroVisual() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('web');
  const [phase, setPhase] = useState<RunPhase>('salida');
  const timersRef = useRef<number[]>([]);

  const scenario = SCENARIOS[scenarioId];

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const runFlow = (targetScenario: ScenarioId = scenarioId) => {
    clearTimers();
    setScenarioId(targetScenario);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('salida');
      return;
    }

    setPhase('entrada');
    timersRef.current.push(
      window.setTimeout(() => setPhase('motor'), 420),
      window.setTimeout(() => setPhase('salida'), 1050)
    );
  };

  const resetFlow = () => {
    clearTimers();
    setPhase('idle');
  };

  const isRunning = phase === 'entrada' || phase === 'motor';
  const isComplete = phase === 'salida';

  const statusText =
    phase === 'idle'
      ? 'Listo para ejecutar'
      : phase === 'entrada'
      ? 'Procesando entrada...'
      : phase === 'motor'
      ? 'Estructurando sistema...'
      : 'Flujo completado';

  return (
    <div
      className="glass-panel rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 dark:border-sky-400/20"
      aria-label="Demostración interactiva conceptual de flujos de SinergIA Tech"
    >
      {/* Cabecera de la demo */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Visualización conceptual del flujo
          </p>
          <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
            Simulador interactivo de arquitectura
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Escenarios de flujo"
          className="flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1"
        >
          {SCENARIO_ORDER.map((id) => {
            const item = SCENARIOS[id];
            const selected = scenarioId === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => runFlow(id)}
                className={cn(
                  'rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer',
                  selected
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lienzo de nodos conectados */}
      <div className="blueprint-grid-fine mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4">
          {/* Nodo 1: Entrada */}
          <div
            className={cn(
              'rounded-lg border bg-[var(--bg-surface)] p-4 transition-colors duration-200',
              phase === 'entrada'
                ? 'border-[var(--accent-tech)]'
                : 'border-[var(--border-subtle)]'
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--accent-tech)]">
                01. {scenario.inputTitle}
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {phase === 'idle' ? 'En espera' : 'Recibido'}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {scenario.inputPayload}
            </p>
          </div>

          {/* Conector SVG 1 -> 2 */}
          <div className="flex justify-center" aria-hidden="true">
            <svg width="160" height="26" viewBox="0 0 160 26" fill="none">
              <path
                d="M80 0 V26"
                stroke="currentColor"
                strokeWidth="1.5"
                className={cn(
                  phase === 'idle'
                    ? 'text-[var(--border-strong)] blueprint-flow-line-paused'
                    : isRunning
                    ? 'text-[var(--accent-tech)] blueprint-flow-line'
                    : 'text-[var(--accent-tech)]'
                )}
              />
              <circle
                cx="80"
                cy="22"
                r="3"
                className={
                  phase === 'idle'
                    ? 'fill-[var(--border-strong)]'
                    : 'fill-[var(--accent-tech)]'
                }
              />
            </svg>
          </div>

          {/* Nodo 2: Motor / Procesamiento */}
          <div
            className={cn(
              'rounded-lg border bg-[var(--bg-surface)] p-4 transition-colors duration-200',
              phase === 'motor'
                ? 'border-[var(--accent-ai)]'
                : isComplete
                ? 'border-[var(--border-strong)]'
                : 'border-[var(--border-subtle)]'
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--accent-ai)]">
                02. {scenario.engineTitle}
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {phase === 'motor'
                  ? 'Procesando'
                  : isComplete
                  ? 'Aplicado'
                  : 'Pendiente'}
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {scenario.engineSteps.map((step) => (
                <div
                  key={step}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-2 font-mono text-xs text-[var(--text-primary)]"
                >
                  {step}
                </div>
              ))}
            </div>
          </div>

          {/* Conector SVG 2 -> 3 */}
          <div className="flex justify-center" aria-hidden="true">
            <svg width="160" height="26" viewBox="0 0 160 26" fill="none">
              <path
                d="M80 0 V26"
                stroke="currentColor"
                strokeWidth="1.5"
                className={cn(
                  phase === 'motor'
                    ? 'text-[var(--accent-energy)] blueprint-flow-line'
                    : isComplete
                    ? 'text-[var(--accent-energy)]'
                    : 'text-[var(--border-strong)] blueprint-flow-line-paused'
                )}
              />
              <circle
                cx="80"
                cy="22"
                r="3"
                className={
                  isComplete || phase === 'motor'
                    ? 'fill-[var(--accent-energy)]'
                    : 'fill-[var(--border-strong)]'
                }
              />
            </svg>
          </div>

          {/* Nodo 3: Salida estructurada */}
          <div
            className={cn(
              'rounded-lg border bg-[var(--bg-surface)] p-4 transition-colors duration-200',
              isComplete
                ? 'border-[var(--accent-energy)]'
                : 'border-[var(--border-subtle)] opacity-75'
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--accent-energy)]">
                03. {scenario.outputTitle}
              </span>
              {isComplete && (
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent-energy)]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Listo</span>
                </span>
              )}
            </div>
            <p className="mt-1.5 text-sm text-[var(--text-primary)]">
              {scenario.outputSummary}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
              {scenario.outputDeliverables.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Barra de control interactiva */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
        <p aria-live="polite" className="font-mono text-xs text-[var(--text-secondary)]">
          Estado: <span className="font-medium text-[var(--text-primary)]">{statusText}</span>
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetFlow}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reiniciar</span>
          </button>
          <button
            type="button"
            onClick={() => runFlow(scenarioId)}
            disabled={isRunning}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)] disabled:opacity-60 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isRunning ? 'Ejecutando...' : 'Ejecutar flujo'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
