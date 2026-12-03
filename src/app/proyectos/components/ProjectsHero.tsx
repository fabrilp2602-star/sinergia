import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function ProjectsHero() {
  return (
    <section className="blueprint-grid border-b border-[var(--border-subtle)] pt-30 pb-16 sm:pt-36 sm:pb-20">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Portafolio y ecosistema"
          title="Proyectos e iniciativas con alcance y relación transparentes"
          description="Presentamos las iniciativas autorizadas del ecosistema con etiquetas claras sobre su vínculo con SinergIA Tech. No incluimos métricas inventadas ni atribuimos marcas independientes como propiedad directa."
        />
      </Container>
    </section>
  );
}
