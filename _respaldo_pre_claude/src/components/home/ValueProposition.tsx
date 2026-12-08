import { brandContent } from '@/content/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

export function ValueProposition() {
  const { problemsSolved } = brandContent;

  return (
    <section
      id="que-resolvemos"
      aria-labelledby="titulo-que-resolvemos"
      className="section-inverse border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={problemsSolved.eyebrow}
            title={problemsSolved.title}
            description={problemsSolved.description}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] md:grid-cols-2 md:divide-y-0 lg:grid-cols-3">
          {problemsSolved.items.map((item, idx) => (
            <Reveal
              key={item.index}
              delayMs={idx * 40}
              className="border-[var(--border-subtle)] py-7 md:border-b md:px-6 md:odd:border-r lg:border-r lg:nth-[3n]:border-r-0 lg:nth-last-[-n+3]:border-b-0"
            >
              <span className="font-mono text-xs tabular-nums text-[var(--accent-tech)]">
                {item.index}.
              </span>
              <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
