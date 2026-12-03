import { ArrowRight, Check } from 'lucide-react';
import { serviceCapabilities } from '@/content/services';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';
import { CapabilityMicroDemo } from '@/components/home/CapabilitiesBento/CapabilityMicroDemo';

export function ServicesGrid() {
  return (
    <section
      aria-label="Detalle de capacidades de SinergIA Tech"
      className="border-b border-[var(--border-subtle)] py-18 sm:py-22"
    >
      <Container className="space-y-8">
        {serviceCapabilities.map((service) => (
          <article
            key={service.id}
            id={service.id}
            className="grid grid-cols-1 gap-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tabular-nums text-[var(--accent-tech)]">
                {service.index}. {service.shortTitle}
              </p>
              <h2 className="mt-2.5 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                {service.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {service.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 border-y border-[var(--border-subtle)] py-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Problema que resuelve
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.problem}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Entregable típico
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.deliverable}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {service.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-energy)]"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Cuándo conviene
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                  {service.idealFor}
                </p>
                <CapabilityMicroDemo type={service.demoType} />
              </div>

              <div className="mt-6 flex justify-start">
                <LinkButton
                  href={`/contacto?interes=${encodeURIComponent(service.id)}`}
                  variant="secondary"
                  size="sm"
                >
                  <span>Consultar sobre esta capacidad</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>
          </article>
        ))}
      </Container>
    </section>
  );
}
