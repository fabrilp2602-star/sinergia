import { ArrowUpRight } from 'lucide-react';
import { brandContent } from '@/content/brand';
import { Container } from '@/components/ui/Container';

const tones = ['teal', 'violet', 'amber', 'rose'];

export function Principles() {
  return (
    <section aria-labelledby="titulo-principios" className="overflow-hidden bg-[var(--bg-surface)] py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-tech)]">Nuestro sistema operativo</p>
            <h2 id="titulo-principios" className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-tight tracking-tight text-[var(--text-primary)]">Cuatro ideas que se sienten en cada producto.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">No son frases de pared. Son decisiones concretas sobre cómo diseñamos, construimos y entregamos.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {brandContent.principles.map((principle, index) => (
            <article key={principle.index} className={`group relative min-h-[260px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 transition-transform duration-200 hover:-translate-y-1`}>
              <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl ${toneClass(tones[index])}`} />
              <div className="relative flex h-full flex-col justify-between">
                <div><span className="font-mono text-xs text-[var(--accent-tech)]">{principle.index} / 04</span><h3 className="mt-7 max-w-[12rem] font-[family-name:var(--font-display)] text-xl font-semibold leading-tight text-[var(--text-primary)]">{principle.title}</h3></div>
                <div><p className="text-sm leading-relaxed text-[var(--text-secondary)]">{principle.description}</p><ArrowUpRight className="mt-5 h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" /></div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function toneClass(tone: string) {
  return { teal: 'bg-teal-400/25', violet: 'bg-violet-400/25', amber: 'bg-amber-400/25', rose: 'bg-rose-400/25' }[tone] ?? 'bg-cyan-400/25';
}
