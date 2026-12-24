'use client';

import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CreditCard,
  Cpu,
  Layers,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  Zap,
} from 'lucide-react';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Consola Operativa SinergIA 100% vectorial (nítida en Retina/4K/móvil, cero borrosidad)
 * con superposición animada de circuitos integrados, transistores y pulsos de señal.
 */
export function ServicesHeroVisual() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.48, ease: EASE_OUT }}
      className="relative mx-auto w-full max-w-[440px] overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 shadow-[var(--card-shadow-hover)]"
    >
      {/* Cabecera compacta */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
            Consola Operativa SinergIA
          </p>
          <p className="truncate text-xs font-bold text-[var(--text-primary)] sm:text-[13px]">
            Web + WhatsApp IA + CRM en vivo
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" aria-hidden="true" />
          Edge Live
        </span>
      </div>

      {/* Escenario principal compacto y ultra-nítido con pistas PCB + transistores animados */}
      <div className="relative mt-3 overflow-hidden rounded-2xl border border-[#19c1d2]/25 bg-gradient-to-br from-[#020a1c] via-[#041433] to-[#021029] p-3.5 text-[#f4f9ff]">
        {/* Capa vectorial de circuitos integrados y transistores con pulsos luminosos */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 270"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="rgba(117, 232, 228, 0.22)" strokeWidth="1">
            <path d="M0 44 H76 L98 66 H190" />
            <path d="M420 52 H334 L310 76 H240" />
            <path d="M0 210 H84 L112 182 H188" />
            <path d="M420 202 H330 L300 172 H242" />
            <path d="M210 0 V52 M210 218 V270" strokeDasharray="3 4" />
          </g>
          {/* Símbolos estilizados de transistor / compuerta lógica */}
          <g stroke="#19c1d2" strokeOpacity="0.4" strokeWidth="1.2">
            <circle cx="98" cy="66" r="10" />
            <path d="M94 61 V71 M98 64 L103 60 M98 68 L103 72" />
            <circle cx="330" cy="202" r="10" />
            <path d="M326 197 V207 M330 200 L335 196 M330 204 L335 208" />
          </g>
          {/* Pulsos de señal viajando por los buses */}
          <path
            className="circuit-pulse-line"
            d="M0 44 H76 L98 66 H190"
            stroke="#75e8e4"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            className="circuit-pulse-line-slow"
            d="M420 202 H330 L300 172 H242"
            stroke="#19c1d2"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Pads / nodos SMD */}
          <g fill="#75e8e4" fillOpacity="0.65">
            <circle cx="190" cy="66" r="2.5" />
            <circle cx="240" cy="76" r="2.5" />
            <circle cx="188" cy="182" r="2.5" />
            <circle cx="242" cy="172" r="2.5" />
          </g>
        </svg>

        {/* Tarjetas superiores flotantes nítidas */}
        <div className="relative z-10 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-[#75e8e4]/35 bg-[#051838]/90 px-3 py-2 backdrop-blur-md">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/20 text-[#25D366]">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold text-white">Lead WhatsApp</p>
              <p className="inline-flex items-center gap-1 font-mono text-[9.5px] text-[#75e8e4]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                Nuevo contacto
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-[#0a65c7]/45 bg-[#051838]/90 px-2.5 py-2 font-mono text-[9.5px] text-[#bdd4ec] backdrop-blur-md">
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
            <ArrowRight className="h-3 w-3 text-[#75e8e4]" aria-hidden="true" />
            <Bot className="h-3.5 w-3.5 text-[#19c1d2]" aria-hidden="true" />
            <ArrowRight className="h-3 w-3 text-[#75e8e4]" aria-hidden="true" />
            <Layers className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
            <span className="ml-0.5 font-semibold text-white">CRM</span>
          </div>
        </div>

        {/* Gráficas vectoriales SVG ultra-nítidas (sin texto falso de ingresos) */}
        <div className="relative z-10 mt-2.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-[#041129]/90 p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9.5px] text-[#9ec0d9]">Captación</span>
              <span className="inline-flex items-center gap-0.5 rounded bg-[#19c1d2]/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#75e8e4]">
                <TrendingUp className="h-2.5 w-2.5" aria-hidden="true" />
                Google
              </span>
            </div>
            <svg viewBox="0 0 140 44" fill="none" className="mt-2 h-10 w-full">
              <defs>
                <linearGradient id="sinergiaCurveA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#19c1d2" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#19c1d2" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M2 38 C22 34, 34 22, 54 26 C74 30, 88 14, 108 16 C122 17, 130 8, 138 6 L138 42 L2 42 Z"
                fill="url(#sinergiaCurveA)"
              />
              <path
                d="M2 38 C22 34, 34 22, 54 26 C74 30, 88 14, 108 16 C122 17, 130 8, 138 6"
                stroke="#75e8e4"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="138" cy="6" r="3" fill="#75e8e4" />
            </svg>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#041129]/90 p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9.5px] text-[#9ec0d9]">Automatización</span>
              <span className="rounded bg-[#0a65c7]/35 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#75e8e4]">
                24/7
              </span>
            </div>
            <svg viewBox="0 0 140 44" fill="none" className="mt-2 h-10 w-full">
              <defs>
                <linearGradient id="sinergiaCurveB" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M2 36 C20 30, 36 32, 56 20 C76 8, 92 22, 114 12 C126 7, 132 5, 138 4 L138 42 L2 42 Z"
                fill="url(#sinergiaCurveB)"
              />
              <path
                d="M2 36 C20 30, 36 32, 56 20 C76 8, 92 22, 114 12 C126 7, 132 5, 138 4"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="138" cy="4" r="3" fill="#38bdf8" />
            </svg>
          </div>
        </div>

        {/* Pipeline CRM real + estado de pagos */}
        <div className="relative z-10 mt-2.5 rounded-xl border border-white/10 bg-[#041129]/90 p-2.5">
          <p className="font-mono text-[9.5px] font-semibold tracking-wider text-[#9ec0d9] uppercase">
            Pipeline CRM integrado
          </p>
          <div className="mt-2 grid grid-cols-4 gap-1.5 text-center font-mono text-[9.5px]">
            {[
              { label: 'Ingreso', tone: 'border-[#19c1d2]/45 bg-[#19c1d2]/12 text-[#75e8e4]' },
              { label: 'Triaje IA', tone: 'border-[#38bdf8]/45 bg-[#38bdf8]/12 text-[#bae6fd]' },
              { label: 'Cotización', tone: 'border-[#0a65c7]/55 bg-[#0a65c7]/22 text-[#e0f2fe]' },
              { label: 'Cierre', tone: 'border-[#25D366]/45 bg-[#25D366]/14 text-[#86efac]' },
            ].map((stage) => (
              <div key={stage.label} className={`rounded-lg border px-1 py-1.5 font-semibold ${stage.tone}`}>
                {stage.label}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-[#25D366]/35 bg-[#052329]/85 px-3 py-2">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-white">
            <CheckCircle2 className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            Pago conciliado
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-[#86efac]">
            <CreditCard className="h-3 w-3" aria-hidden="true" />
            Pichincha · PayPhone · Stripe
          </span>
        </div>
      </div>

      {/* 3 sellos técnicos compactos abajo */}
      <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-2">
          <Zap className="mx-auto h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <p className="mt-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)]">
            Carga &lt; 1.0s
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-2">
          <Cpu className="mx-auto h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <p className="mt-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)]">
            Triaje IA 24/7
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-2">
          <ShieldCheck className="mx-auto h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <p className="mt-0.5 font-mono text-[10px] font-semibold text-[var(--text-primary)]">
            Zero Trust
          </p>
        </div>
      </div>
    </motion.div>
  );
}
