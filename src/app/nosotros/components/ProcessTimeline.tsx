import { brandContent } from '@/content/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function ProcessTimeline() {
  const { process } = brandContent;

  return (
    <section
      aria-labelledby="titulo-proceso-nosotros"
      className="border-b border-[var(--border-subtle)] py-18 sm:py-22"
    >
      <Container size="narrow">
        <SectionHeading
          eyebrow="Metodología"
          title="De la primera conversación a un sistema en evolución"
          description={process.description}
        />

        <ol className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {process.steps.map((step) => (
            <li
              key={step.step}
              className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-4">
                <span className="font-mono text-xs tabular-nums text-[var(--accent-tech)]">
                  Etapa {step.step}
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                  {step.title}
                </h3>
              </div>
              <div className="sm:col-span-8">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.summary}
                </p>
                <p className="mt-2.5 font-mono text-xs text-[var(--text-muted)]">
                  Entregable esperado:{' '}
                  <span className="text-[var(--text-primary)]">{step.output}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
