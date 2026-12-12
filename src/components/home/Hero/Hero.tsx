import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { brandContent } from '@/content/brand';
import { HeroCopy } from './HeroCopy';
import { HeroShowcase } from './HeroShowcase';

export function Hero() {
  const { hero } = brandContent;
  return (
    <section
      aria-label="Presentación de SinergIA Tech"
      data-contact-zone="hero"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[image:var(--hero-bg)] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[calc(100svh-7rem)] lg:py-24"
    >
      {/* Fondo estático para proteger LCP, estabilidad visual y métricas publicitarias. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-cyan-400/14 blur-[100px] dark:bg-cyan-400/16" />
        <div
          className="absolute top-12 right-0 h-[440px] w-[440px] rounded-full bg-[var(--brand-magenta)]/5 blur-[110px] dark:bg-[var(--brand-magenta)]/8"
        />
        <div
          className="absolute -bottom-24 left-1/3 h-[340px] w-[340px] rounded-full bg-cyan-500/10 blur-[95px] dark:bg-cyan-500/12"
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
              <stop offset="0.7" stopColor="var(--brand-magenta)" stopOpacity="0.24" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroWaveB" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--brand-magenta)" stopOpacity="0" />
              <stop offset="0.45" stopColor="#38bdf8" stopOpacity="0.5" />
              <stop offset="0.8" stopColor="var(--brand-magenta)" stopOpacity="0.2" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <Container size="wide" className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <HeroCopy />
          </div>
          <div className="relative pb-8 lg:col-span-5 lg:pb-0">
            <HeroShowcase />

            {/* Teaser entry-offer — debajo del showcase, alineado a la derecha */}
            <Link
              href={hero.entryLink.href}
              className="group mt-5 flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-r from-cyan-500/8 via-sky-500/5 to-indigo-500/8 px-4 py-3.5 backdrop-blur-sm transition-all duration-200 hover:border-[var(--accent-tech)]/50 hover:from-cyan-500/14 hover:via-sky-500/10 hover:to-indigo-500/14"
              aria-label={hero.entryLink.label}
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-[var(--accent-tech)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--accent-tech)]">Oferta de entrada</span>
                <span className="block text-sm font-medium text-[var(--text-primary)] leading-snug">{hero.entryLink.label}</span>
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[var(--accent-tech)] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
