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
      className="blueprint-grid border-b border-[var(--border-subtle)] py-14 sm:py-20"
    >
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-[var(--accent-tech)]/45 bg-[linear-gradient(135deg,var(--bg-surface),var(--bg-surface-elevated))] p-6 shadow-[0_22px_70px_-32px_rgba(34,211,238,0.45)] sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="grid grid-cols-1 gap-8 border-b border-[var(--border-subtle)] pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs font-medium text-[var(--accent-energy)]">
                  {offer.eyebrow}
                </p>
                <h2
                  id="titulo-oferta-inicial"
                  className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.12] tracking-tight text-[var(--text-primary)]"
                >
                  {offer.title}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                  {offer.summary}
                </p>
              </div>

              <div className="flex flex-col items-start lg:col-span-4 lg:items-end">
                <p className="font-[family-name:var(--font-display)] text-4xl font-bold tabular-nums tracking-tight text-[var(--accent-tech)]">
                  {offer.priceLabel}
                </p>
                <p className="mt-1.5 text-xs text-[var(--text-muted)] lg:text-right">
                  {offer.priceNote}
                </p>
                <div className="mt-5">
                  <LinkButton href={offer.ctaHref} size="lg">
                    <span>{offer.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </LinkButton>
                </div>
              </div>
            </div>

            <SmallCarousel embedded />

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
                  {offer.includedTitle}
                </h3>
                <ul className="mt-4 space-y-3">
                  {offer.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-energy)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
                  {offer.excludedTitle}
                </h3>
                <ul className="mt-4 space-y-3">
                  {offer.excluded.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <Minus
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-8 border-t border-[var(--border-subtle)] pt-6 text-sm leading-relaxed text-[var(--text-secondary)]">
              {offer.scaleNote}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
