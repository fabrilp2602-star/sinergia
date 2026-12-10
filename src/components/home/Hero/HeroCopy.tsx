'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { brandContent } from '@/content/brand';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { MagneticButton } from '@/components/motion/KineticPrimitives';

const HERO_HIGHLIGHTS = [
  'Sitios web que explican tu oferta y facilitan el contacto',
  'Automatización definida a partir de tus procesos y herramientas',
  'Alcance y costos acordados antes de comenzar',
];

export function HeroCopy() {
  const { hero } = brandContent;

  return (
    <div className="flex flex-col justify-center">

      {/* Eyebrow — primera en aparecer */}
      <Reveal variant="fade-up" delayMs={0}>
        <p className="font-mono text-xs font-medium tracking-wide text-[var(--accent-tech)]">
          {hero.eyebrow}
        </p>
      </Reveal>

      {/* H1 — línea a línea con masked-line */}
      <div className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[var(--text-primary)]">
        <Reveal variant="masked-line" delayMs={100}>
          <span className="block">{hero.headlineLine1}</span>
        </Reveal>
        <Reveal variant="masked-line" delayMs={200}>
          <span className="block bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400">
            {hero.headlineLine2}
          </span>
        </Reveal>
      </div>

      {/* Subtítulo */}
      <Reveal variant="fade-up" delayMs={280}>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {hero.subtitle}
        </p>
      </Reveal>

      {/* CTAs — el primario con MagneticButton */}
      <Reveal variant="fade-up" delayMs={380}>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <MagneticButton
            as="a"
            href={hero.primaryCta.href}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-6 py-3 text-base font-semibold text-slate-950 shadow-[0_10px_30px_-8px_rgba(34,211,238,0.5)] transition-[filter] hover:brightness-105 sm:w-auto"
          >
            <span>{hero.primaryCta.label}</span>
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          </MagneticButton>
          <LinkButton
            href={hero.secondaryCta.href}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto rounded-xl glass-panel"
          >
            {hero.secondaryCta.label}
          </LinkButton>
        </div>
      </Reveal>

      {/* Highlights con stagger */}
      <Reveal variant="fade-up" delayMs={480}>
        <ul className="mt-6 space-y-2">
          {HERO_HIGHLIGHTS.map((line, i) => (
            <li
              key={line}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-energy)]"
                aria-hidden="true"
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Entry link */}
      <Reveal variant="fade-up" delayMs={580}>
        <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
          <Link
            href={hero.entryLink.href}
            className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
          >
            <span>{hero.entryLink.label}</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[var(--accent-tech)] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Reveal>

    </div>
  );
}
