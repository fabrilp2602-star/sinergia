import type { ProjectItem } from '@/types/content';

interface ProjectVisualBlueprintProps {
  variant: ProjectItem['previewVariant'];
  title: string;
}

/**
 * Representaciones arquitectonicas conceptuales en SVG.
 * No simulan capturas reales de productos ni inventan metricas.
 */
export function ProjectVisualBlueprint({ variant, title }: ProjectVisualBlueprintProps) {
  return (
    <div
      className="blueprint-grid-fine relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
      aria-label={`Representación conceptual de arquitectura para ${title}`}
    >
      <svg
        viewBox="0 0 360 210"
        fill="none"
        className="h-full w-full"
        role="img"
        aria-label={`Diagrama conceptual de ${title}`}
      >
        {variant === 'energy' && (
          <>
            <rect
              x="24"
              y="28"
              width="96"
              height="56"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]"
              strokeWidth="1.2"
            />
            <rect
              x="148"
              y="28"
              width="188"
              height="154"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--accent-energy)]"
              strokeWidth="1.2"
            />
            <rect
              x="24"
              y="108"
              width="96"
              height="74"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]"
              strokeWidth="1.2"
            />
            <path
              d="M120 56 H148 M120 144 H148"
              className="stroke-[var(--accent-energy)]"
              strokeWidth="1.4"
              strokeDasharray="4 4"
            />
            <path
              d="M172 138 L206 112 L238 124 L274 86 L312 96"
              className="stroke-[var(--accent-energy)]"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="274" cy="86" r="4" className="fill-[var(--accent-energy)]" />
            <rect x="38" y="46" width="52" height="6" rx="2" className="fill-[var(--text-primary)]/60" />
            <rect x="38" y="60" width="66" height="5" rx="2" className="fill-[var(--text-muted)]/40" />
            <rect x="172" y="48" width="84" height="6" rx="2" className="fill-[var(--text-primary)]/70" />
            <rect x="172" y="62" width="120" height="5" rx="2" className="fill-[var(--text-muted)]/40" />
          </>
        )}

        {variant === 'education' && (
          <>
            <rect
              x="24"
              y="26"
              width="312"
              height="34"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]"
              strokeWidth="1.2"
            />
            <rect
              x="24"
              y="76"
              width="148"
              height="108"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--accent-tech)]"
              strokeWidth="1.2"
            />
            <rect
              x="188"
              y="76"
              width="148"
              height="48"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]"
              strokeWidth="1.2"
            />
            <rect
              x="188"
              y="136"
              width="148"
              height="48"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]"
              strokeWidth="1.2"
            />
            <rect x="40" y="40" width="76" height="6" rx="2" className="fill-[var(--accent-tech)]/80" />
            <rect x="40" y="96" width="96" height="7" rx="2" className="fill-[var(--text-primary)]/70" />
            <rect x="40" y="112" width="112" height="5" rx="2" className="fill-[var(--text-muted)]/45" />
            <rect x="40" y="124" width="88" height="5" rx="2" className="fill-[var(--text-muted)]/35" />
            <rect x="40" y="148" width="64" height="16" rx="4" className="fill-[var(--accent-tech)]/25" />
            <rect x="204" y="94" width="88" height="6" rx="2" className="fill-[var(--text-primary)]/60" />
            <rect x="204" y="154" width="96" height="6" rx="2" className="fill-[var(--text-primary)]/60" />
          </>
        )}

        {variant === 'academy' && (
          <>
            <rect
              x="24"
              y="28"
              width="104"
              height="154"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]"
              strokeWidth="1.2"
            />
            <rect
              x="144"
              y="28"
              width="192"
              height="154"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--accent-ai)]"
              strokeWidth="1.2"
            />
            <rect x="40" y="48" width="72" height="6" rx="2" className="fill-[var(--accent-ai)]/80" />
            <rect x="40" y="72" width="64" height="5" rx="2" className="fill-[var(--text-muted)]/45" />
            <rect x="40" y="92" width="72" height="5" rx="2" className="fill-[var(--text-muted)]/35" />
            <rect x="40" y="112" width="56" height="5" rx="2" className="fill-[var(--text-muted)]/35" />
            <rect x="164" y="48" width="118" height="8" rx="2" className="fill-[var(--text-primary)]/70" />
            <rect x="164" y="68" width="152" height="5" rx="2" className="fill-[var(--text-muted)]/40" />
            <rect x="164" y="94" width="70" height="64" rx="5" className="fill-[var(--bg-surface-muted)] stroke-[var(--border-subtle)]" />
            <rect x="246" y="94" width="70" height="64" rx="5" className="fill-[var(--bg-surface-muted)] stroke-[var(--border-subtle)]" />
          </>
        )}

        {variant === 'partner' && (
          <>
            <rect
              x="24"
              y="56"
              width="124"
              height="98"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]"
              strokeWidth="1.2"
            />
            <rect
              x="212"
              y="56"
              width="124"
              height="98"
              rx="6"
              className="fill-[var(--bg-surface)] stroke-[var(--accent-tech)]"
              strokeWidth="1.2"
            />
            <path
              d="M148 105 H212"
              className="stroke-[var(--accent-tech)]"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="180" cy="105" r="14" className="fill-[var(--bg-surface)] stroke-[var(--accent-tech)]" strokeWidth="1.2" />
            <circle cx="180" cy="105" r="3" className="fill-[var(--accent-tech)]" />
            <rect x="42" y="84" width="76" height="6" rx="2" className="fill-[var(--text-primary)]/65" />
            <rect x="42" y="100" width="88" height="5" rx="2" className="fill-[var(--text-muted)]/40" />
            <rect x="230" y="84" width="80" height="6" rx="2" className="fill-[var(--accent-tech)]/80" />
            <rect x="230" y="100" width="88" height="5" rx="2" className="fill-[var(--text-muted)]/40" />
          </>
        )}
      </svg>

      <span className="absolute right-3 bottom-2.5 font-mono text-[10px] text-[var(--text-muted)]">
        Vista conceptual
      </span>
    </div>
  );
}
