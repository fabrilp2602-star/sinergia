import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  FileCheck2,
  MessageCircle,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Entrada',
    description: 'Mensaje recibido',
    Icon: MessageCircle,
    tone: 'text-cyan-300 bg-cyan-400/10 ring-cyan-300/20',
  },
  {
    number: '02',
    title: 'IA aplicada',
    description: 'Analiza la solicitud',
    Icon: BrainCircuit,
    tone: 'text-violet-200 bg-violet-400/10 ring-violet-300/25',
  },
  {
    number: '03',
    title: 'Resultado',
    description: 'Respuesta y acción',
    Icon: FileCheck2,
    tone: 'text-cyan-200 bg-sky-400/10 ring-sky-300/20',
  },
];

export function HeroShowcase() {
  return (
    <figure
      role="img"
      aria-label="Flujo automatizado: una consulta entra, la inteligencia artificial la procesa y genera un resultado."
      className="relative mx-auto w-full max-w-[640px] select-none lg:mt-2"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-400/10 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[linear-gradient(145deg,rgba(13,27,49,0.96),rgba(7,16,32,0.98))] p-5 shadow-[0_28px_80px_-44px_rgba(0,0,0,0.9)] sm:p-7 lg:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(148,163,184,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.2)_1px,transparent_1px)] [background-size:32px_32px]"
        />

        <div className="relative">
          <div className="mb-7 flex items-center justify-between gap-4 border-b border-white/10 pb-4 sm:mb-9">
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-cyan-300 sm:text-xs">
                FLUJO DIGITAL
              </p>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                De una consulta a una acción útil
              </p>
            </div>
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.65)]"
            />
          </div>

          <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center sm:gap-2 lg:gap-3">
            {steps.map(({ number, title, description, Icon, tone }, index) => (
              <div key={number} className="contents">
                <div
                  className={`relative flex min-h-[92px] items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3.5 sm:min-h-[150px] sm:flex-col sm:items-start sm:justify-between sm:gap-5 sm:px-4 sm:py-4 lg:px-5 ${
                    index === 1
                      ? 'border-violet-300/25 bg-violet-950/20 shadow-[0_16px_42px_-30px_rgba(167,139,250,0.6)]'
                      : ''
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${tone}`}
                  >
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-slate-500">
                      {number}
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-slate-100 sm:text-base">
                      {title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                      {description}
                    </span>
                  </span>
                </div>

                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mx-auto flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-slate-950/70 text-cyan-300 sm:mx-0"
                  >
                    <ArrowRight className="hidden h-4 w-4 sm:block" />
                    <ArrowDown className="h-4 w-4 sm:hidden" />
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4 sm:mt-7 sm:pt-5">
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-cyan-400/50 to-transparent" />
            <p className="text-center text-[10px] font-medium tracking-wide text-slate-400 sm:text-xs">
              Tecnología conectada a procesos reales
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-violet-400/40 to-transparent" />
          </div>
        </div>
      </div>
    </figure>
  );
}
