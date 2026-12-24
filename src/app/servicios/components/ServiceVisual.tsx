'use client';

import { motion, useReducedMotion } from 'motion/react';
import {
  Bot,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  Globe,
  Lock,
  Mail,
  MessageCircle,
  Search,
  Sliders,
  Sparkles,
  Zap,
} from 'lucide-react';

export type ServiceVisualKind = 'web' | 'flow' | 'software' | 'chat' | 'ux' | 'dashboard';

interface ServiceVisualProps {
  kind: ServiceVisualKind;
}

const ease = [0.23, 1, 0.32, 1] as const;

/** 01 — Experiencias Web & Conversión SEO/GEO */
function WebConversionVisual() {
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--card-shadow)]">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
        <span className="font-mono text-[11px] font-semibold text-[var(--accent)] uppercase">
          Embudo Google → WhatsApp
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">Core Web Vitals A+</span>
      </div>

      <div className="mt-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] p-3.5">
        <div className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)]">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <span className="truncate">servicios profesionales en Ecuador</span>
        </div>
        <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
          Resultado orgánico indexado con Schema.org + previsualización directa en IA.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
        {[
          { score: '99', label: 'Performance' },
          { score: '100', label: 'SEO & GEO' },
          { score: '1-clic', label: 'WhatsApp' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
          >
            <p className="font-display text-xl font-bold text-[var(--accent)] tabular-nums">
              {item.score}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 02 — Automatización operativa */
function FlowVisual() {
  const reduce = useReducedMotion();
  const steps = [
    { icon: Mail, label: 'Ingresa solicitud web o WhatsApp' },
    { icon: Zap, label: 'Validación y filtro automático' },
    { icon: Database, label: 'Registro limpio en base de datos / CRM' },
    { icon: MessageCircle, label: 'Alerta inmediata al vendedor asignado' },
  ];
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--card-shadow)]">
      <p className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent)] uppercase">
        Pipeline automatizado en vivo
      </p>
      <ol className="relative mt-5 space-y-3.5">
        <span
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-5 w-px bg-[var(--border-subtle)]"
        />
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute top-6 left-[17px] h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]"
            animate={{ y: [0, 178, 178] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.8, 1] }}
          />
        )}
        {steps.map(({ icon: Icon, label }, i) => (
          <motion.li
            key={label}
            initial={reduce ? false : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.45, delay: i * 0.08, ease }}
            className="relative flex items-center gap-3.5"
          >
            <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--accent)]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
              {label}
            </span>
          </motion.li>
        ))}
      </ol>
      <p className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <FileSpreadsheet className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
        Cero copiar y pegar datos entre hojas de cálculo.
      </p>
    </div>
  );
}

/** 03 — Software y plataformas a medida (RBAC + API + Pagos) */
function SoftwareArchitectureVisual() {
  const modules = [
    { role: 'Dirección / Admin', access: 'Métricas financieras, auditoría y roles', status: 'RBAC Activo' },
    { role: 'Equipo Comercial', access: 'Pipeline de cotizaciones y seguimiento', status: 'Tiempo real' },
    { role: 'Portal Cliente', access: 'Pagos Pichincha / PayPhone / Stripe', status: 'Cifrado TLS' },
  ];
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--card-shadow)]">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent)] uppercase">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Arquitectura Multi-Rol Segura
        </span>
        <span className="font-mono text-[10px] text-[var(--text-muted)]">Next.js + Cloud DB</span>
      </div>
      <div className="mt-4 space-y-3">
        {modules.map((mod) => (
          <div
            key={mod.role}
            className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
          >
            <div>
              <p className="text-sm font-bold text-[var(--text-primary)]">{mod.role}</p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{mod.access}</p>
            </div>
            <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent)]">
              {mod.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 04 — IA Aplicada (sin emojis genéricos) */
function ChatVisual() {
  const reduce = useReducedMotion();
  const messages = [
    { from: 'client', text: 'Hola, necesito cotizar un sistema de reservas y pagos.' },
    {
      from: 'bot',
      text: 'Con gusto. ¿Prefieres empezar con landing de captación o plataforma completa con pasarela bancaria?',
    },
    { from: 'client', text: 'Plataforma completa con cobros en Ecuador.' },
    {
      from: 'bot',
      text: 'Registrado. Agendé tu diagnóstico técnico y envié el resumen al ingeniero líder.',
    },
  ] as const;

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#041026] shadow-[var(--card-shadow-hover)]">
      <div className="flex items-center gap-3 border-b border-[#75e8e4]/15 bg-[#071938] px-4 py-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#19c1d2]/20 text-[#75e8e4]">
          <Bot className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-bold text-white">Agente Comercial IA</p>
          <p className="font-mono text-[10.5px] text-[#75e8e4]">Atención 24/7 · Triaje inteligente</p>
        </div>
      </div>
      <div className="space-y-2.5 px-4 py-4">
        {messages.map((m, i) => (
          <motion.div
            key={m.text}
            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.38, delay: 0.1 + i * 0.16, ease }}
            className={
              m.from === 'client'
                ? 'ml-auto max-w-[82%] rounded-2xl rounded-tr-xs bg-[#0a65c7] px-3.5 py-2 text-xs leading-relaxed text-white sm:text-sm'
                : 'max-w-[86%] rounded-2xl rounded-tl-xs border border-[#75e8e4]/20 bg-[#092046] px-3.5 py-2 text-xs leading-relaxed text-[#f4f9ff] sm:text-sm'
            }
          >
            {m.text}
          </motion.div>
        ))}
      </div>
      <p className="flex items-center justify-center gap-1.5 border-t border-white/10 py-2 font-mono text-[10px] text-[#84a4c6]">
        <Sparkles className="h-3 w-3 text-[#19c1d2]" aria-hidden="true" />
         Supervisión humana y reglas verificadas
      </p>
    </div>
  );
}

/** 05 — Diseño de Producto & UX Dual */
function UxSystemVisual() {
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--card-shadow)]">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent)] uppercase">
          <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
          Sistema de Diseño &amp; Accesibilidad
        </span>
        <span className="font-mono text-[10px] text-[var(--text-muted)]">WCAG 2.2 AA</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#0a65c7]/20 bg-white p-3.5 text-[#04122c]">
          <p className="font-mono text-[10px] font-semibold text-[#0a65c7] uppercase">Modo Claro</p>
          <p className="mt-1 text-sm font-bold">Lectura editorial</p>
          <p className="mt-1 text-xs text-[#2b4263]">Contraste &gt; 11:1</p>
        </div>
        <div className="rounded-xl border border-[#75e8e4]/30 bg-[#051431] p-3.5 text-[#f4f9ff]">
          <p className="font-mono text-[10px] font-semibold text-[#75e8e4] uppercase">Modo Oscuro</p>
          <p className="mt-1 text-sm font-bold">Zafiro metálico</p>
          <p className="mt-1 text-xs text-[#bdd4ec]">Cero fatiga visual</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
          <Globe className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          Mobile-First 360px → 4K
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--accent)]">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          Targets ≥ 44px
        </span>
      </div>
    </div>
  );
}

/** 06 — Analítica e Integración de Datos */
function DashboardVisual() {
  const reduce = useReducedMotion();
  const heights = ['h-[42%]', 'h-[58%]', 'h-[51%]', 'h-[70%]', 'h-[66%]', 'h-[84%]', 'h-[94%]'];
  const days = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--card-shadow)]">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-bold text-[var(--text-primary)]">Conversiones atribuidas por canal</p>
        <p className="font-mono text-[10.5px] text-[var(--accent)]">GA4 + Meta CAPI + CRM</p>
      </div>
      <div className="mt-6 flex h-36 items-end gap-3">
        {days.map((day, i) => (
          <div key={day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <motion.div
              initial={reduce ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.6, delay: i * 0.06, ease }}
              className={`w-full origin-bottom rounded-t-md bg-gradient-to-t from-[#0a65c7]/45 to-[#19c1d2] ${heights[i]}`}
            />
            <span className="font-mono text-[11px] text-[var(--text-muted)]">{day}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-[var(--border-subtle)] pt-3.5 text-center">
        {['Google SEO', 'WhatsApp IA', 'Ventas CRM'].map((label) => (
          <div key={label} className="rounded-lg bg-[var(--bg-canvas)] px-2 py-2">
            <p className="text-[11px] text-[var(--text-muted)]">{label}</p>
            <p className="text-xs font-bold text-[var(--accent)]">Sincronizado</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServiceVisual({ kind }: ServiceVisualProps) {
  if (kind === 'web') return <WebConversionVisual />;
  if (kind === 'flow') return <FlowVisual />;
  if (kind === 'software') return <SoftwareArchitectureVisual />;
  if (kind === 'chat') return <ChatVisual />;
  if (kind === 'ux') return <UxSystemVisual />;
  return <DashboardVisual />;
}
