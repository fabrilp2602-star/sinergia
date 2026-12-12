import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/motion/Reveal';
import { brandContent } from '@/content/brand';

export function AboutPreview() {
  return (
    <section aria-labelledby="titulo-nosotros-preview" className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-tech)]">Cómo pensamos</p>
            <h2 id="titulo-nosotros-preview" className="mt-4 max-w-xl font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[var(--text-primary)]">Tecnología con criterio. Diseño con intención.</h2>
          </Reveal>
          <Reveal delayMs={80}>
            <p className="text-lg leading-relaxed text-[var(--text-secondary)]">{brandContent.positioning} Combinamos diseño, ingeniería y automatización para convertir necesidades concretas en herramientas digitales que puedan evolucionar.</p>
            <Link href="/nosotros" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-[var(--accent-tech)] hover:text-[var(--text-primary)]">Conoce cómo trabajamos <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
