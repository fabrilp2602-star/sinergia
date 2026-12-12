'use client';

import { CheckCircle2, MessageCircle } from 'lucide-react';
import { brandContent } from '@/content/brand';
import { LinkButton } from '@/components/ui/Button';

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
      <div>
        <p className="font-mono text-xs font-medium tracking-wide text-[var(--accent-tech)]">
          {hero.eyebrow}
        </p>
      </div>

      {/* H1 — línea a línea con masked-line */}
      <div>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[var(--text-primary)]">
          <span className="block">{hero.headlineLine1}</span>
          <span className="block bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400">
            {hero.headlineLine2}
          </span>
        </h1>
      </div>

      {/* Subtítulo */}
      <div>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {hero.subtitle}
        </p>
      </div>

      {/* CTAs — el primario con MagneticButton */}
      <div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <LinkButton
            href={hero.primaryCta.href}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-6 py-3 text-base font-semibold text-slate-950 shadow-[0_10px_30px_-8px_rgba(34,211,238,0.5)] sm:w-auto"
          >
            <span>{hero.primaryCta.label}</span>
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          </LinkButton>
          <LinkButton
            href={hero.secondaryCta.href}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto rounded-xl glass-panel"
          >
            {hero.secondaryCta.label}
          </LinkButton>
        </div>
      </div>

      {/* Highlights con stagger */}
      <div>
        <ul className="mt-6 space-y-2">
          {HERO_HIGHLIGHTS.map((line, i) => (
            <li
              key={line}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-energy)]"
                aria-hidden="true"
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
