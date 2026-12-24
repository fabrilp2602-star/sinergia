import Link from 'next/link';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { serviceCapabilities } from '@/content/services';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';
import { ServiceVisual, type ServiceVisualKind } from './ServiceVisual';

const WHATSAPP_NUMBER = '593958839655';

/** Presentación comercial por servicio: precio de entrada, visual y ejemplo real. */
const SERVICE_EXTRAS: Record<
  string,
  {
    price: string;
    visual: ServiceVisualKind;
    image?: { src: string; alt: string; domain: string };
    example?: { label: string; href: string };
  }
> = {
  'experiencias-digitales': {
    price: 'Landing desde USD 50 · sitios completos a cotizar',
    visual: 'browser',
    image: { src: '/images/projects/vermilion-desktop.webp', alt: 'Sitio de Vermilion desarrollado por SinergIA Tech', domain: 'vermilionroutes.com' },
    example: { label: 'Ver caso Vermilion', href: '/proyectos/vermilion' },
  },
  automatizacion: { price: 'Cotización en 24 horas', visual: 'flow' },
  'software-a-medida': {
    price: 'Cotización por fases',
    visual: 'browser',
    image: { src: '/images/projects/nexo-desktop.webp', alt: 'Sitio de Nexo Talento desarrollado por SinergIA Tech', domain: 'nexotalento.com' },
    example: { label: 'Ver caso Nexo Talento', href: '/proyectos/nexo-talento' },
  },
  'ia-aplicada': { price: 'WhatsApp con IA · cotización en 24 horas', visual: 'chat' },
  'diseno-producto': {
    price: 'Incluido en cada proyecto o por separado',
    visual: 'browser',
    image: { src: '/images/projects/electro-desktop.webp', alt: 'Sitio de Electroformación desarrollado por SinergIA Tech', domain: 'electroformacion.com' },
    example: { label: 'Ver caso Electroformación', href: '/proyectos/electroformacion' },
  },
  'analitica-integracion': { price: 'Cotización en 24 horas', visual: 'dashboard' },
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

      <Container className="mt-14 max-w-6xl space-y-20 sm:space-y-24">
        {serviceCapabilities.map((service, i) => {
          const extra = SERVICE_EXTRAS[service.id] ?? { price: 'Cotización en 24 horas', visual: 'dashboard' as const };
          const reversed = i % 2 === 1;
          const waText = encodeURIComponent(`Hola SinergIA Tech, quiero cotizar: ${service.title}.`);
          return (
            <article key={service.id} id={service.id} className="scroll-mt-36">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn(reversed && 'lg:order-2')}>
                  <p className="font-mono text-xs text-[var(--accent-tech)]">
                    {service.index} · {service.shortTitle}
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-tight text-[var(--text-primary)]">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-[var(--text-secondary)]">{service.summary}</p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">Antes</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{service.problem}</p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">Con SinergIA</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">{service.deliverable}</p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3 text-base text-[var(--text-secondary)]">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-energy)]" aria-hidden="true" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-sm text-[var(--text-muted)]">
                    <span className="font-medium text-[var(--text-primary)]">Ideal para:</span> {service.idealFor}
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-placement={`servicio-${service.id}`}
                      className="tactile-press inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--btn-whatsapp-bg)] px-6 text-sm font-semibold text-[var(--btn-whatsapp-fg)] hover:bg-[var(--btn-whatsapp-hover)]"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      Cotizar este servicio
                    </a>
                    {extra.example && (
                      <Link
                        href={extra.example.href}
                        className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-tech)]"
                      >
                        {extra.example.label}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <p className="mt-3 font-mono text-xs text-[var(--accent-tech)]">{extra.price}</p>
                </Reveal>

                <Reveal delayMs={120} className={cn(reversed && 'lg:order-1')}>
                  <ServiceVisual kind={extra.visual} image={extra.image} />
                </Reveal>
              </div>
            </article>
          );
        })}
      </Container>
    </section>
  );
}
