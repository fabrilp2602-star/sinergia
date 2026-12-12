import { ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { serviceCapabilities } from '@/content/services';

const HIGHLIGHTS = [
  'Apps web a medida, desde landing hasta plataforma compleja',
  'Automatizaciones e IA que encajan en tus procesos reales',
  'Alcance, tecnología y costo acordados antes de comenzar',
];

export function ServicesHero() {
  return (
    <section
      aria-label="Servicios de SinergIA Tech"
      data-contact-zone="hero"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Fondo — blobs y curvas igual que el hero del landing */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-cyan-400/18 blur-[100px] dark:bg-cyan-400/20" />
        <div className="absolute top-12 right-0 h-[440px] w-[440px] rounded-full bg-indigo-500/14 blur-[110px] dark:bg-indigo-500/22" />
        <div className="absolute -bottom-24 left-1/3 h-[340px] w-[340px] rounded-full bg-emerald-400/12 blur-[95px] dark:bg-emerald-400/14" />
        <svg
          className="absolute inset-0 h-full w-full opacity-35 dark:opacity-45"
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M-80 480 C 260 340, 560 610, 920 420 C 1180 280, 1340 360, 1520 260" stroke="url(#svgWaveA)" strokeWidth="1.5" />
          <path d="M-120 240 C 280 420, 680 140, 1080 320 C 1280 410, 1400 280, 1560 190" stroke="url(#svgWaveB)" strokeWidth="1.2" />
          <defs>
            <linearGradient id="svgWaveA" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22d3ee" stopOpacity="0" />
              <stop offset="0.35" stopColor="#22d3ee" stopOpacity="0.65" />
              <stop offset="0.7" stopColor="#818cf8" stopOpacity="0.55" />
              <stop offset="1" stopColor="#34d399" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="svgWaveB" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#818cf8" stopOpacity="0" />
              <stop offset="0.45" stopColor="#38bdf8" stopOpacity="0.5" />
              <stop offset="0.8" stopColor="#34d399" stopOpacity="0.45" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <Container className="relative">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-wide text-[var(--accent-tech)]">
              Servicios y capacidades
            </p>

            <h1 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-[var(--text-primary)]">
              <span className="block">Construimos aplicaciones web</span>
              <span className="block bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400">
                a tu medida.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Desde una primera presencia digital hasta plataformas complejas con IA integrada. Cada solución nace de un problema concreto y crece por etapas claras.
            </p>

            <div className="mt-7">
              <a
                href="https://wa.me/593958839655?text=Hola%20SinergIA%20Tech%2C%20quiero%20consultar%20mi%20proyecto"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-6 py-3 text-base font-semibold text-slate-950 shadow-[0_10px_30px_-8px_rgba(34,211,238,0.5)] transition-[filter] hover:brightness-105 sm:w-auto"
              >
                <span>Cotiza por WhatsApp</span>
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-6 space-y-2">
              {HIGHLIGHTS.map((line, i) => (
                <li key={line} className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm" style={{ transitionDelay: `${i * 60}ms` }}>
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-energy)]" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Explora nuestras capacidades" className="lg:col-span-5 lg:pt-2">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Explora por necesidad
            </p>
            <ol className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {serviceCapabilities.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    className="group flex min-h-14 items-center gap-4 py-3 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-tech)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-tech)]"
                  >
                    <span className="font-mono text-xs text-[var(--accent-tech)]">{service.index}</span>
                    <span className="flex-1 text-sm font-medium sm:text-base">{service.shortTitle}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-tech)]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              Seis capacidades que pueden combinarse y crecer por etapas, según lo que tu operación necesita.
            </p>
          </nav>
        </div>
      </Container>
    </section>
  );
}
