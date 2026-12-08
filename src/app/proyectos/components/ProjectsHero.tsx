import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function ProjectsHero() {
  return (
    <section className="blueprint-grid border-b border-[var(--border-subtle)] pt-30 pb-16 sm:pt-36 sm:pb-20">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Portafolio"
          title="Proyectos que hemos diseñado y desarrollado"
          description="Sitios, plataformas y sistemas en producción para empresas de turismo, energía, formación y selección de talento. Cada ficha cuenta el reto, la solución y la tecnología."
        />
      </Container>
    </section>
  );
}
