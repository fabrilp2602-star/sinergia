import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: 'h1' | 'h2';
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as = 'h2',
  align = 'left',
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;

  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 font-mono text-xs font-medium tracking-normal text-[var(--accent-tech)]">
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className={cn(
          'font-[family-name:var(--font-display)] font-semibold tracking-tight text-[var(--text-primary)]',
          as === 'h1'
            ? 'text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.08]'
            : 'text-[clamp(1.65rem,2.6vw,2.35rem)] leading-[1.16]'
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      )}
    </div>
  );
}
