import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';

export function ServicesHero() {
  return (
    <section className="blueprint-grid border-b border-[var(--border-subtle)] pt-30 pb-16 sm:pt-36 sm:pb-20">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Servicios y capacidades"
          title="Soluciones digitales diseñadas para resolver problemas concretos"
          description="Trabajamos desde una presencia web inicial hasta software a medida, automatización operativa e inteligencia artificial aplicada, con alcances claros por etapa."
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
      </Container>
    </section>
  );
}
