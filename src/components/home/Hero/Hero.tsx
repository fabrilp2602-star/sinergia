import { Container } from '@/components/ui/Container';
import { HeroCopy } from './HeroCopy';
import Image from 'next/image';

export function Hero() {
  return (
    <section
      aria-label="Presentación de SinergIA Tech"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-24 pb-16 sm:pt-28 sm:pb-22"
    >
      {/* Fondo estático para proteger LCP, estabilidad visual y métricas publicitarias. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-cyan-400/18 blur-[100px] dark:bg-cyan-400/20"
        />
        <div
          className="absolute top-12 right-0 h-[440px] w-[440px] rounded-full bg-indigo-500/14 blur-[110px] dark:bg-indigo-500/22"
        />
        <div
          className="absolute -bottom-24 left-1/3 h-[340px] w-[340px] rounded-full bg-emerald-400/12 blur-[95px] dark:bg-emerald-400/14"
        />

        {/* Curvas organicas luminosas sutiles */}
        <svg
          className="absolute inset-0 h-full w-full opacity-35 dark:opacity-45"
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 480 C 260 340, 560 610, 920 420 C 1180 280, 1340 360, 1520 260"
            stroke="url(#heroWaveA)"
            strokeWidth="1.5"
          />
          <path
            d="M-120 240 C 280 420, 680 140, 1080 320 C 1280 410, 1400 280, 1560 190"
            stroke="url(#heroWaveB)"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="heroWaveA" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22d3ee" stopOpacity="0" />
              <stop offset="0.35" stopColor="#22d3ee" stopOpacity="0.65" />
              <stop offset="0.7" stopColor="#818cf8" stopOpacity="0.55" />
              <stop offset="1" stopColor="#34d399" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroWaveB" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#818cf8" stopOpacity="0" />
              <stop offset="0.45" stopColor="#38bdf8" stopOpacity="0.5" />
              <stop offset="0.8" stopColor="#34d399" stopOpacity="0.45" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <Container className="relative">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <HeroCopy />
          </div>
          <div className="lg:col-span-6 flex items-center justify-center lg:pt-16">
            <div className="group w-full max-w-[800px] lg:w-[115%] lg:max-w-none lg:shrink-0 rounded-2xl transition-[transform,box-shadow] duration-500 ease-out motion-safe:hover:-translate-y-2 motion-safe:hover:scale-[1.015] motion-safe:hover:shadow-[0_20px_65px_rgba(35,196,220,0.22)]">
              <Image src="/images/hero-dashboard-transparent.png" alt="Ilustración conceptual de un dashboard con CRM, inteligencia artificial y pagos; cifras de ejemplo" width={1672} height={941} priority className="w-full h-auto lg:aspect-[1672/1270] lg:h-auto lg:object-fill" />
              <p className="mt-2 text-right text-xs text-[var(--text-secondary)]">Vista conceptual · Datos ilustrativos</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
