import { ArrowRight, Check } from 'lucide-react';
import { brandContent } from '@/content/brand';
import { Container } from '@/components/ui/Container';

export function ProcessTimeline() {
  const { process } = brandContent;
  return (
    <section aria-labelledby="titulo-proceso-nosotros" className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-energy)]">{process.eyebrow}</p>
            <h2 id="titulo-proceso-nosotros" className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-tight tracking-tight text-[var(--text-primary)]">Construir bien también es saber qué sigue.</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--text-secondary)]">{process.description}</p>
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-[11px] text-[var(--text-muted)]"><span className="h-2 w-2 rounded-full bg-emerald-400" /> sistema en evolución</div>
          </div>

          <ol className="relative space-y-3 before:absolute before:bottom-6 before:left-[1.05rem] before:top-6 before:w-px before:bg-[var(--border-strong)]">
            {process.steps.map((step, index) => (
              <li key={step.step} className="relative grid gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 pl-14 transition-colors hover:border-[var(--border-strong)] sm:grid-cols-[.8fr_1.4fr] sm:p-6 sm:pl-14">
                <span className="absolute left-3 top-6 flex h-5 w-5 items-center justify-center rounded-full border border-[var(--accent-tech)] bg-[var(--bg-canvas)] font-mono text-[9px] text-[var(--accent-tech)]">{index + 1}</span>
                <div><p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-tech)]">Etapa {step.step}</p><h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text-primary)]">{step.title}</h3></div>
                <div><p className="text-sm leading-relaxed text-[var(--text-secondary)]">{step.summary}</p><p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-energy)]" aria-hidden="true" /><span>{step.output}</span></p></div>
                <ArrowRight className="absolute right-5 top-6 hidden h-4 w-4 text-[var(--text-muted)] sm:block" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
