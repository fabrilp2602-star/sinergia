import Link from 'next/link';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { serviceCapabilities } from '@/content/services';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';
import { ServiceVisual, type ServiceVisualKind } from './ServiceVisual';

const WHATSAPP_NUMBER = '593958839655';

/** Presentación comercial por servicio: precio claro, visual exclusivo y caso relacionado. */
const SERVICE_EXTRAS: Record<
  string,
  {
    price: string;
    visual: ServiceVisualKind;
    example?: { label: string; href: string };
  }
> = {
  'experiencias-digitales': {
    price: 'Landing desde USD 50 · sitios corporativos con precio cerrado',
    visual: 'web',
    example: { label: 'Explorar caso Vermilion', href: '/proyectos/vermilion' },
  },
  automatizacion: { price: 'Diagnóstico gratuito · cotización en 24 horas', visual: 'flow' },
  'software-a-medida': {
    price: 'Arquitectura modular · entrega por etapas',
    visual: 'software',
    example: { label: 'Explorar caso Nexo Talento', href: '/proyectos/nexo-talento' },
  },
  'ia-aplicada': { price: 'Bots de WhatsApp y web con IA · atención 24/7', visual: 'chat' },
  'diseno-producto': {
    price: 'Incluido en cada desarrollo o auditoría UX dedicada',
    visual: 'ux',
    example: { label: 'Explorar caso Electroformación', href: '/proyectos/electroformacion' },
  },
  'analitica-integracion': { price: 'Integración GA4, Meta, APIs y tableros en vivo', visual: 'dashboard' },
};

export function ServicesGrid() {
  return (
    <section aria-label="Servicios de SinergIA Tech" className="border-b border-[var(--border-subtle)] pb-20 sm:pb-24">
      <nav
        aria-label="Ir a un servicio"
        className="sticky top-16 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-xl"
      >
        <Container className="max-w-6xl">
          <ul className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
            {serviceCapabilities.map((service) => (
              <li key={service.id} className="shrink-0">
                <a
                  href={`#${service.id}`}
                  className="inline-flex min-h-9 items-center rounded-full border border-[var(--border-subtle)] px-4 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-tech)] hover:text-[var(--text-primary)] sm:text-sm"
                >
                  {service.shortTitle}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <Container className="mt-14 max-w-6xl space-y-18 sm:space-y-22">
        {serviceCapabilities.map((service, i) => {
          const extra = SERVICE_EXTRAS[service.id] ?? { price: 'Cotización en 24 horas', visual: 'dashboard' as const };
          const reversed = i % 2 === 1;
          const waText = encodeURIComponent(`Hola SinergIA Tech, quiero cotizar: ${service.title}.`);

          return (
            <article key={service.id} id={service.id} className="scroll-mt-36">
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
                {/* Columna de explicación */}
                <Reveal className={cn('flex flex-col justify-between', reversed && 'lg:order-2')}>
                  <div>
                    <p className="font-mono text-xs font-semibold text-[var(--accent-tech)]">
                      {service.index} · {service.shortTitle}
                    </p>
                    <h2 className="mt-2.5 font-[family-name:var(--font-display)] text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-[1.1] tracking-tight text-[var(--text-primary)]">
                      {service.title}
                    </h2>
                    <p className="mt-3.5 text-base leading-relaxed text-[var(--text-secondary)]">
                      {service.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                          Antes
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {service.problem}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-4">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                          Con SinergIA
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                          {service.deliverable}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-energy)]" aria-hidden="true" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                {/* Columna opuesta equilibrada: Visual + Ideal para + Botones simétricos + Precio */}
                <Reveal
                  delayMs={90}
                  className={cn('flex flex-col justify-between gap-4', reversed && 'lg:order-1')}
                >
                  <ServiceVisual kind={extra.visual} />

                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--card-shadow)]">
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--text-primary)]">Ideal para:</span>{' '}
                      {service.idealFor}
                    </p>

                    <div
                      className={cn(
                        'mt-4 grid grid-cols-1 gap-2.5',
                        extra.example && 'sm:grid-cols-2'
                      )}
                    >
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-placement={`servicio-${service.id}`}
                        className="tactile-press inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--btn-whatsapp-bg)] px-5 text-sm font-semibold text-[var(--btn-whatsapp-fg)] hover:bg-[var(--btn-whatsapp-hover)]"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        Cotizar este servicio
                      </a>

                      {extra.example && (
                        <Link
                          href={extra.example.href}
                          className="group tactile-press inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] px-5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                        >
                          {extra.example.label}
                          <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      )}
                    </div>

                    <p className="mt-3 text-center font-mono text-xs text-[var(--accent-tech)] sm:text-left">
                      {extra.price}
                    </p>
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
