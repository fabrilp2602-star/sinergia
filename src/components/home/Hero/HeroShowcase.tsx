import {
  Bot,
  Calendar,
  Check,
  CheckCheck,
  Clock,
  Database,
  FileCheck2,
  LayoutGrid,
  MessageCircle,
  Settings,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';

export function HeroShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-[640px] select-none lg:mt-2">
      {/* Resplandores neón ambientales */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 top-6 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-4 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl"
      />

      {/* =====================================================================
          VERSIÓN MÓVIL (< sm): Apilado limpio y compacto
         ===================================================================== */}
      <div className="flex flex-col gap-3 rounded-2xl border border-cyan-500/30 bg-[var(--brand-night)] p-4 shadow-2xl sm:hidden">
        <div className="flex items-center justify-between rounded-xl border border-cyan-400/50 bg-slate-900/90 p-3.5 shadow-[0_0_20px_-5px_rgba(34,211,238,0.4)]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
              <MessageCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-white">Entrada: Lead WhatsApp</p>
              <p className="text-xs text-cyan-300/80">Captura automática 24/7</p>
            </div>
          </div>
          <Check className="h-4 w-4 text-cyan-400" />
        </div>

        <div className="rounded-xl border-2 border-fuchsia-400/70 bg-gradient-to-b from-slate-900 to-fuchsia-950/40 p-4 text-center shadow-[0_0_25px_-5px_rgba(217,70,239,0.5)]">
          <Bot className="mx-auto mb-1.5 h-7 w-7 text-fuchsia-300" />
          <p className="text-sm font-bold text-white">Agente de IA</p>
          <p className="text-xs text-fuchsia-200/80">Procesamiento y Calificación</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-cyan-400/50 bg-slate-900/90 p-3">
            <p className="text-[11px] text-slate-300">Eficiencia</p>
            <p className="text-lg font-extrabold text-cyan-300">+64%</p>
            <p className="text-[10px] text-cyan-200/70">120 hrs/mes</p>
          </div>
          <div className="rounded-xl border border-cyan-400/50 bg-slate-900/90 p-3">
            <FileCheck2 className="mb-1 h-4 w-4 text-cyan-300" />
            <p className="text-xs font-bold text-white">CRM &amp; Factura</p>
            <p className="text-[10px] text-cyan-200/70">Envío en 1.2s</p>
          </div>
        </div>
      </div>

      {/* =====================================================================
          VERSIÓN DESKTOP / TABLET (>= sm): Proporción fija 16:11 exacta
          Todos los elementos y cables SVG usan coordenadas relativas al 100%
         ===================================================================== */}
      <div className="relative hidden aspect-[16/11] w-full sm:block">
        {/* VENTANA PRINCIPAL (Lienzo de trabajo oscuro) */}
        <div className="absolute inset-x-0 bottom-5 top-4 overflow-hidden rounded-2xl border border-cyan-500/30 bg-[var(--brand-night)] shadow-[0_0_50px_-12px_rgba(6,182,212,0.35)] backdrop-blur-xl">
          {/* Cuadrícula neón sutil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#22d3ee_1px,transparent_1px),linear-gradient(to_bottom,#22d3ee_1px,transparent_1px)] bg-[size:36px_36px] opacity-[0.09]"
          />

          {/* Barra superior tipo ventana */}
          <div className="flex h-8 items-center gap-1.5 border-b border-white/5 bg-slate-950/60 px-3.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>

          {/* Barra lateral izquierda decorativa (como en el mockup) */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-8 flex w-10 flex-col items-center gap-4 border-r border-white/5 bg-slate-950/40 pt-3 text-slate-500"
          >
            <span className="rounded-lg bg-cyan-500/15 p-1.5 text-cyan-400">
              <LayoutGrid className="h-3.5 w-3.5" />
            </span>
            <Users className="h-3.5 w-3.5" />
            <Clock className="h-3.5 w-3.5" />
            <Calendar className="h-3.5 w-3.5" />
            <Database className="h-3.5 w-3.5" />
            <Settings className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* ===================================================================
            CAPA SVG DE CABLES NEÓN (Sistema de coordenadas 640 x 440)
            Cada punto de inicio/fin coincide exactamente con los bordes de las tarjetas
           =================================================================== */}
        <svg
          aria-hidden="true"
          viewBox="0 0 640 440"
          fill="none"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          <defs>
            <linearGradient id="cable-in" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="60%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="var(--brand-magenta)" />
            </linearGradient>
            <linearGradient id="cable-out" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--brand-magenta)" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <filter id="glow-line" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* CABLE 1: Borde derecho de "Entrada" (186, 128) -> Borde izq superior de "Agente IA" (246, 205) */}
          <path
            d="M 186 128 C 222 128, 210 205, 246 205"
            stroke="url(#cable-in)"
            strokeWidth="2.5"
            filter="url(#glow-line)"
          />
          <path
            d="M 186 128 C 222 128, 210 205, 246 205"
            stroke="#a5f3fc"
            strokeWidth="2.5"
            strokeDasharray="6 12"
          />
          <circle cx="186" cy="128" r="3.5" fill="#67e8f9" filter="url(#glow-line)" />

          {/* CABLE 2: Borde inferior de "Entrada" (122, 180) -> Borde izq central de "Agente IA" (246, 224) */}
          <path
            d="M 122 180 C 122 224, 185 224, 246 224"
            stroke="url(#cable-in)"
            strokeWidth="2.5"
            filter="url(#glow-line)"
          />
          <path
            d="M 122 180 C 122 224, 185 224, 246 224"
            stroke="#67e8f9"
            strokeWidth="2.5"
            strokeDasharray="6 12"
          />
          <circle cx="122" cy="180" r="3.5" fill="#22d3ee" filter="url(#glow-line)" />

          {/* CABLE 3: Sensor externo izq (160, 265) -> Borde izq inferior de "Agente IA" (246, 242) */}
          <path
            d="M 160 265 C 205 265, 210 242, 246 242"
            stroke="#22d3ee"
            strokeWidth="2"
            strokeOpacity="0.8"
            filter="url(#glow-line)"
          />
          <circle cx="160" cy="265" r="4" fill="#22d3ee" filter="url(#glow-line)" />

          {/* CABLE 4: Borde derecho superior de "Agente IA" (394, 205) -> Nodo sensor superior (465, 178) */}
          <path
            d="M 394 205 C 430 205, 430 178, 465 178"
            stroke="#c084fc"
            strokeWidth="2"
            strokeOpacity="0.85"
            filter="url(#glow-line)"
          />
          <circle cx="465" cy="178" r="4" fill="var(--brand-magenta)" filter="url(#glow-line)" />

          {/* CABLE 5: Borde derecho central de "Agente IA" (394, 224) -> Borde superior de "CRM & Factura" (498, 265) */}
          <path
            d="M 394 224 C 465 224, 498 232, 498 265"
            stroke="url(#cable-out)"
            strokeWidth="2.5"
            filter="url(#glow-line)"
          />
          <path
            d="M 394 224 C 465 224, 498 232, 498 265"
            stroke="#f0abfc"
            strokeWidth="2.5"
            strokeDasharray="6 12"
          />
          <circle cx="498" cy="265" r="3.5" fill="#22d3ee" filter="url(#glow-line)" />

          {/* CABLE 6: Borde derecho inferior de "Agente IA" (394, 242) -> Borde izq de "CRM & Factura" (432, 326) */}
          <path
            d="M 394 242 C 415 242, 405 326, 432 326"
            stroke="url(#cable-out)"
            strokeWidth="2.5"
            filter="url(#glow-line)"
          />
          <circle cx="432" cy="326" r="3.5" fill="#a855f7" filter="url(#glow-line)" />
        </svg>

        {/* ===================================================================
            NODO 1: Entrada (Top-Left dentro de la ventana)
            Posición exacta: left-[11%] top-[16%] w-[18%] h-[25%]
           =================================================================== */}
        <div
          className="absolute left-[11%] top-[16%] z-20 h-[25%] w-[18%]"
        >
          <div className="relative flex h-full w-full flex-col items-center justify-center rounded-xl border border-cyan-400/55 bg-slate-900/95 p-2.5 text-center shadow-[0_0_25px_-4px_rgba(34,211,238,0.5)]">
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 text-slate-950 shadow-[0_0_10px_#67e8f9]">
              <Check className="h-3 w-3 stroke-[3]" />
            </span>
            <div className="mb-1.5 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/50 bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.45)]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <p className="text-xs font-bold leading-tight text-white">Entrada:</p>
            <p className="mt-0.5 text-[10px] leading-tight text-cyan-200/85">
              Lead WhatsApp
            </p>
          </div>
        </div>

        {/* ===================================================================
            TARJETA FLOTANTE: Eficiencia Operativa (+64%) — Sobresale arriba-dcha
            Posición exacta: right-[2%] top-[0%] w-[33%]
           =================================================================== */}
        <div
          className="absolute right-[2%] top-0 z-30 w-[33%]"
        >
          <div className="rounded-2xl">
            <div className="rounded-2xl border border-cyan-400/50 bg-slate-900/95 p-3.5 shadow-[0_12px_35px_-5px_rgba(6,182,212,0.45)] backdrop-blur-md">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-semibold text-slate-200">
                  Eficiencia Operativa
                </span>
                <TrendingUp className="h-3.5 w-3.5 text-cyan-300" />
              </div>
              <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
                +64%
              </p>

              {/* Gráfico SVG ascendente */}
              <div className="my-1.5 h-10 w-full">
                <svg viewBox="0 0 180 42" className="h-full w-full overflow-visible">
                  <defs>
                    <linearGradient id="eff-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 36 L40 28 L80 31 L120 17 L150 20 L176 4 L176 40 L0 40 Z"
                    fill="url(#eff-grad)"
                  />
                  <path
                    d="M0 36 L40 28 L80 31 L120 17 L150 20 L176 4"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="drop-shadow-[0_0_6px_rgba(34,211,238,0.9)]"
                  />
                  <circle cx="176" cy="4" r="3.5" fill="#cffafe" />
                </svg>
              </div>

              <p className="text-[10px] text-cyan-200/80">
                Ahorro: <span className="font-semibold text-white">120 hrs/mes</span>
              </p>
            </div>
          </div>
        </div>

        {/* ===================================================================
            NODO CENTRAL: Agente IA (Centro exacto)
            Posición exacta: left-[38.5%] top-[37.5%] w-[23%] h-[27%]
           =================================================================== */}
        <div
          className="absolute left-[38.5%] top-[37.5%] z-20 h-[27%] w-[23%]"
        >
          <div className="h-full w-full rounded-2xl">
            <div className="relative flex h-full w-full flex-col items-center justify-center rounded-2xl border-2 border-fuchsia-400/75 bg-gradient-to-b from-slate-900/95 to-fuchsia-950/40 p-3 text-center shadow-[0_0_35px_-4px_rgba(217,70,239,0.6)] transition-transform duration-300 hover:scale-[1.03]">
              <div className="mb-1.5 flex h-11 w-11 items-center justify-center rounded-xl border border-fuchsia-400/60 bg-fuchsia-500/20 text-fuchsia-300 shadow-[0_0_18px_rgba(217,70,239,0.65)]">
                <Bot className="h-6 w-6" />
              </div>
              <p className="text-xs font-bold text-white">Agente IA</p>
              <p className="mt-0.5 text-[10px] leading-tight text-fuchsia-200/85">
                (Procesamiento &amp; Calificación)
              </p>
            </div>
          </div>
        </div>

        {/* ===================================================================
            BADGE ESTADO: SISTEMA ACTIVO • TIEMPO REAL (Borde izquierdo medio)
            Posición exacta: left-[-2%] top-[63%]
           =================================================================== */}
        <div className="absolute -left-2 top-[63%] z-30 inline-flex items-center gap-2 rounded-full border border-cyan-400/45 bg-slate-900/95 px-3.5 py-1.5 text-[10px] font-semibold tracking-wider text-cyan-300 shadow-[0_8px_20px_rgba(0,0,0,0.5)] backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          SISTEMA ACTIVO • TIEMPO REAL
        </div>

        {/* ===================================================================
            CHAT FLOTANTE: IA SinergIA (Sobresale abajo-izquierda)
            Posición exacta: left-[8%] bottom-0 w-[33%]
           =================================================================== */}
        <div
          className="absolute bottom-0 left-[8%] z-30 w-[33%]"
        >
          <div className="rounded-2xl border border-cyan-400/40 bg-slate-900/95 p-3 shadow-[0_12px_30px_rgba(0,0,0,0.6)] backdrop-blur-md">
            {/* Burbuja usuario */}
            <div className="mb-2 flex justify-end">
              <span className="rounded-xl rounded-br-sm bg-indigo-500/30 border border-indigo-400/40 px-2.5 py-1 text-[10px] font-medium text-indigo-100">
                ¿Cotización 40 und.? ⚡
              </span>
            </div>
            {/* Respuesta IA */}
            <div className="flex items-start gap-2">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-500/20 text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <div className="text-[10px] leading-snug">
                <p className="font-semibold text-cyan-300">IA SinergIA:</p>
                <p className="text-slate-200">
                  Cotización enviada automáticamente{' '}
                  <span className="font-mono text-cyan-300">• 1.2s</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================================
            NODO 3: CRM & Factura Electrónica (Bottom-Right dentro de la ventana)
            Posición exacta: left-[67.5%] top-[60%] w-[21%] h-[25%]
           =================================================================== */}
        <div
          className="absolute left-[67.5%] top-[60%] z-20 h-[25%] w-[21%]"
        >
          <div className="relative flex h-full w-full flex-col items-center justify-center rounded-xl border border-cyan-400/55 bg-slate-900/95 p-2.5 text-center shadow-[0_0_25px_-4px_rgba(6,182,212,0.5)]">
            <CheckCheck className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-cyan-400 drop-shadow-[0_0_6px_rgba(103,232,249,0.9)]" />
            <div className="mb-1.5 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/50 bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.45)]">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <p className="text-xs font-bold leading-tight text-white">CRM &amp; Factura</p>
            <p className="mt-0.5 text-[10px] leading-tight text-cyan-200/85">
              Electrónica
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
