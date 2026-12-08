import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';
import { ServicesHeroVisual } from './ServicesHeroVisual';

export function ServicesHero() {
  return (
    <section className="blueprint-grid border-b border-[var(--border-subtle)] pt-30 pb-16 sm:pt-36 sm:pb-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow="Servicios y capacidades"
              title="Diseñamos y desarrollamos aplicaciones web que convierten ideas en sistemas reales"
              description="Desde una primera presencia digital hasta plataformas a medida, automatización operativa e inteligencia artificial aplicada: cada solución nace de un problema concreto y crece por etapas claras."
            />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <LinkButton href="/contacto" size="lg">
                <span>Consultar un proyecto</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="#oferta-inicial" variant="secondary" size="lg">
                Ver opción inicial desde USD 50
              </LinkButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ServicesHeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
