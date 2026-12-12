import Link from 'next/link';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { serviceCapabilities } from '@/content/services';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/motion/Reveal';

const WHATSAPP_NUMBER = '593958839655';

/** Presentación comercial por servicio, con ejemplos reales cuando aplican. */
const SERVICE_EXTRAS: Record<
  string,
  {
    price: string;
    example?: { label: string; href: string };
  }
> = {
  'experiencias-digitales': {
    price: 'Landing desde USD 50 · sitios completos a cotizar',
    example: { label: 'Ver caso Vermilion', href: '/proyectos/vermilion' },
  },
  automatizacion: { price: 'Cotización en 24 horas' },
  'software-a-medida': {
    price: 'Cotización por fases',
    example: { label: 'Ver caso Nexo Talento', href: '/proyectos/nexo-talento' },
  },
  'ia-aplicada': { price: 'WhatsApp con IA · cotización en 24 horas' },
  'diseno-producto': {
    price: 'Incluido en cada proyecto o por separado',
    example: { label: 'Ver caso Electroformación', href: '/proyectos/electroformacion' },
  },
  'analitica-integracion': { price: 'Cotización en 24 horas' },
};

export function ServicesGrid() {
  return (
    <section aria-label="Servicios de SinergIA Tech" className="border-b border-[var(--border-subtle)] pb-20 sm:pb-28">
      {/* Índice fijo para saltar entre servicios */}
      <nav
        aria-label="Ir a un servicio"
        className="sticky top-16 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 backdrop-blur-xl"
      >
        <Container>
          <ul className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
            {serviceCapabilities.map((service) => (
              <li key={service.id} className="shrink-0">
                <a
                  href={`#${service.id}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-[var(--border-subtle)] px-4 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-tech)] hover:text-[var(--text-primary)]"
                >
                  {service.shortTitle}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <Container className="mt-12 divide-y divide-[var(--border-subtle)]">
        {serviceCapabilities.map((service) => {
          const extra = SERVICE_EXTRAS[service.id] ?? { price: 'Cotización en 24 horas' };
          const waText = encodeURIComponent(`Hola SinergIA Tech, quiero cotizar: ${service.title}.`);
          return (
            <article key={service.id} id={service.id} className="scroll-mt-36 py-12 first:pt-0 last:pb-0 sm:py-16">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(15rem,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
                <Reveal>
                  <p className="font-mono text-xs text-[var(--accent-tech)]">
                    {service.index} · {service.shortTitle}
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-tight text-[var(--text-primary)]">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">{service.summary}</p>
                  <p className="mt-6 text-sm text-[var(--text-muted)]">
                    <span className="font-medium text-[var(--text-primary)]">Ideal para:</span> {service.idealFor}
                  </p>
                </Reveal>

                <Reveal delayMs={80}>
                  <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                    <div className="border-l-2 border-[var(--border-strong)] pl-4">
                      <p className="font-mono text-xs uppercase tracking-wide text-[var(--text-muted)]">El reto</p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{service.problem}</p>
                    </div>
                    <div className="border-l-2 border-[var(--accent-tech)] pl-4">
                      <p className="font-mono text-xs uppercase tracking-wide text-[var(--accent-tech)]">La solución</p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{service.deliverable}</p>
                    </div>
                  </div>
                  <ul className="mt-7 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-energy)]" aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border-subtle)] pt-5">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-placement={`servicio-${service.id}`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--text-primary)] underline decoration-[var(--accent-tech)] decoration-2 underline-offset-4 hover:text-[var(--accent-tech)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-tech)]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Cotizar este servicio
                    </a>
                    {extra.example && (
                      <Link href={extra.example.href} className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-tech)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-tech)]">
                        {extra.example.label}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    )}
                    <p className="font-mono text-xs text-[var(--accent-tech)]">{extra.price}</p>
                  </div>
                </Reveal>
              </div>
            </article>
          );
        })}
      </Container>
    </section>
  );
}
