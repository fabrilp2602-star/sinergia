import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function ContactHero() {
  return (
    <section className="blueprint-grid border-b border-[var(--border-subtle)] pt-30 pb-14 sm:pt-36 sm:pb-16">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Contacto"
          title="Cuéntanos qué quieres construir"
          description="Comparte el contexto de tu idea, negocio o proceso. Revisamos cada consulta para proponer un primer paso claro y realista."
        />
      </Container>
    </section>
  );
}
