import { brandContent } from '@/content/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Principles() {
  return (
    <section
      aria-labelledby="titulo-principios"
      className="border-b border-[var(--border-subtle)] py-18 sm:py-22"
    >
      <Container>
        <SectionHeading
          eyebrow="Criterios de trabajo"
          title="Cómo tomamos decisiones de diseño e ingeniería"
          description="Preferimos sistemas limpios, alcances honestos y entregas verificables antes que promesas grandilocuentes."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {brandContent.principles.map((principle) => (
            <article
              key={principle.index}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <span className="font-mono text-xs tabular-nums text-[var(--accent-tech)]">
                {principle.index}.
              </span>
              <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
