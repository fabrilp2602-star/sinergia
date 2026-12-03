import { brandContent } from '@/content/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function AboutHero() {
  return (
    <section className="blueprint-grid border-b border-[var(--border-subtle)] pt-30 pb-16 sm:pt-36 sm:pb-20">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Nosotros"
          title="Ingeniería con criterio comercial y diseño con propósito"
          description={brandContent.positioning}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs text-[var(--accent-tech)]">Propósito</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Construir sistemas claros que permitan pasar de una idea o proceso manual a una solución digital que realmente se usa.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[var(--accent-tech)]">Enfoque progresivo</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Acompañamos desde una presencia inicial bien ejecutada hasta plataformas, automatizaciones e IA aplicada por etapas.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[var(--accent-tech)]">Rol en el ecosistema</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              SinergIA Tech es la marca tecnológica matriz. Las demás líneas del ecosistema operan con equipos, sitios y alcances independientes.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
