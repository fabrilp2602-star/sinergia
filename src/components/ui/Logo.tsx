import { cn } from '@/lib/utils';

interface LogoProps {
  tone?: 'auto' | 'dark-surface';
  className?: string;
}

export function Logo({ tone = 'auto', className }: LogoProps) {
  const isDarkSurface = tone === 'dark-surface';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-base font-semibold tracking-tight whitespace-nowrap shrink-0',
        isDarkSurface ? 'text-[#f4f5f7]' : 'text-[var(--text-primary)]',
        className
      )}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="7"
          className={
            isDarkSurface
              ? 'fill-[#0e121b] stroke-[#38bdf8]/40'
              : 'fill-[var(--bg-surface)] stroke-[var(--border-strong)]'
          }
          strokeWidth="1.25"
        />
        <path
          d="M9.5 12L16 8.25L22.5 12V20L16 23.75L9.5 20V12Z"
          className={isDarkSurface ? 'stroke-[#38bdf8]' : 'stroke-[var(--accent-tech)]'}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 12L16 15.75L22.5 12"
          className={isDarkSurface ? 'stroke-[#f4f5f7]' : 'stroke-[var(--text-primary)]'}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M16 15.75V23.75"
          className={isDarkSurface ? 'stroke-[#38bdf8]' : 'stroke-[var(--accent-tech)]'}
          strokeWidth="1.3"
        />
        <circle
          cx="16"
          cy="15.75"
          r="1.9"
          className={isDarkSurface ? 'fill-[#38bdf8]' : 'fill-[var(--accent-tech)]'}
        />
      </svg>
      <span>
        Sinerg<span className={isDarkSurface ? 'text-[#38bdf8]' : 'text-[var(--accent-tech)]'}>IA</span> Tech
      </span>
    </span>
  );
}
