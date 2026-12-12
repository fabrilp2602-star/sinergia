import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';

const disciplines = [
  ['01', 'Energía'],
  ['02', 'Formación'],
  ['03', 'Turismo'],
  ['04', 'Talento'],
];

export function ProjectsHero() {
  return (
    <section
      data-contact-zone="hero"
      className="projects-editorial relative isolate overflow-hidden border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 top-0 h-[28rem] w-[28rem] rounded-full bg-[var(--accent-tech-soft)] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-[var(--accent-ai-soft)] blur-3xl" />
      </div>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-tech)]">
              Portafolio <span className="px-2 text-[var(--accent-fire)]">/</span> SinergIA Tech
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[.98] tracking-[-.045em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
              Tecnología aplicada.
              <span className="mt-2 block bg-gradient-to-r from-[var(--accent-tech)] via-cyan-400 to-[var(--accent-ai)] bg-clip-text pb-1 text-transparent">
                Proyectos reales.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)] sm:text-xl">
              Sitios y plataformas para turismo, energía, formación y talento. Mira qué hace cada producto y cómo está construido.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#proyectos-listado"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 text-sm font-semibold text-[var(--btn-primary-fg)] transition-transform hover:-translate-y-0.5"
              >
                Explorar proyectos <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/contacto#formulario-contacto"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-tech)] hover:text-[var(--accent-tech)]"
              >
                Hablemos de tu idea <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside
            aria-label="Áreas de los proyectos"
            className="projects-index relative overflow-hidden rounded-[1.75rem] border border-[var(--border-subtle)] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[.18em] text-[var(--text-muted)]">Selección 2026</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-6xl font-semibold tracking-[-.07em] text-[var(--text-primary)] sm:text-7xl">04<span className="text-[var(--accent-tech)]">.</span></p>
              </div>
              <span aria-hidden="true" className="mt-2 h-3 w-3 rounded-full bg-[var(--accent-fire)] shadow-[0_0_24px_var(--accent-fire)]" />
            </div>
            <div className="mt-8 divide-y divide-[var(--border-subtle)]">
              {disciplines.map(([number, label]) => (
                <div key={number} className="flex items-center justify-between py-3.5">
                  <span className="font-mono text-xs text-[var(--text-muted)]">{number}</span>
                  <span className="ml-5 flex-1 text-right text-sm font-medium text-[var(--text-primary)]">{label}</span>
                  <span aria-hidden="true" className="ml-4 h-px w-12 bg-gradient-to-r from-[var(--accent-tech)]/70 to-transparent sm:w-20" />
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-[var(--text-muted)]">Estrategia, diseño y desarrollo en productos digitales independientes.</p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
