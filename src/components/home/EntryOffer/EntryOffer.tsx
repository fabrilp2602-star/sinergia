import { ArrowRight, Check, Minus } from 'lucide-react';
import { entryOfferContent } from '@/content/pricing';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { SmallCarousel } from '@/components/home/FeaturedProjects/SmallCarousel';

export function EntryOffer() {
  const offer = entryOfferContent;

  return (
    <section
      id="oferta-inicial"
      aria-labelledby="titulo-oferta-inicial"
      className="blueprint-grid scroll-mt-[4.5rem] border-b border-[var(--border-subtle)] pb-12 pt-4 sm:pb-16 sm:pt-5"
    >
      <Container>
        <Reveal>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.7fr)] lg:gap-12">
            <div className="max-w-3xl pt-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-energy)]">
                {offer.eyebrow}
              </p>
              <h2
                id="titulo-oferta-inicial"
                className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-tight text-[var(--text-primary)]"
              >
                {offer.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {offer.summary}
              </p>
            </div>

            <aside className="relative overflow-hidden rounded-2xl border border-[var(--accent-tech)]/35 bg-[var(--bg-surface)] p-6 shadow-[var(--glass-shadow)] sm:p-7">
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[var(--accent-tech)]/10 blur-3xl" />
              <p className="relative font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Inversión inicial
              </p>
              <p className="relative mt-2 font-[family-name:var(--font-display)] text-4xl font-bold tabular-nums tracking-tight text-[var(--accent-tech)]">
                {offer.priceLabel}
              </p>
              <p className="relative mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {offer.priceNote}
              </p>
              <div className="relative mt-5">
                <LinkButton href={offer.ctaHref} size="lg" className="w-full justify-center">
                  <span>{offer.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </aside>
          </div>

        </Reveal>
      </Container>

      {/* Carrusel de ejemplos reales — después del copy de precio, antes del detalle */}
      <div className="my-10 border-y border-[var(--border-subtle)] py-10">
        <SmallCarousel embedded />
      </div>

      <Container>
        <Reveal>
          <div className="mt-0 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            <article className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.045] p-5 sm:p-7">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                {offer.includedTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {offer.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-energy)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                {offer.excludedTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {offer.excluded.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <p className="mt-8 text-sm leading-relaxed text-[var(--text-secondary)]">
            {offer.scaleNote}
          </p>
        </Reveal>
      </Container>
    </section>

  );
}
