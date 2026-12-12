import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

const references = [
  {
    name: 'Nexo Talento',
    image: '/images/projects/nexo-capture.png',
    description: 'Plataforma independiente dedicada al talento y las oportunidades profesionales.',
  },
  {
    name: 'Modulares GM',
    image: '/images/projects/modulares-capture.png',
    description: 'Marca independiente especializada en diseño, construcción y mobiliario.',
  },
  {
    name: 'Electroformación',
    image: '/images/projects/electro-local-capture-optimized.webp',
    description: 'Formación técnica, instalaciones eléctricas y orientación profesional.',
  },
];

export function RelatedReferences() {
  return (
    <section aria-label="Referencias del ecosistema" className="py-12 sm:py-14">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Marcas relacionadas"
            title="Referencias del ecosistema"
            description="Proyectos independientes que forman parte de nuestro ecosistema digital."
          />
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {references.map((reference, index) => (
            <Reveal key={reference.name} delayMs={index * 45}>
              <article className="h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-[border-color] duration-150 hover:border-[var(--border-strong)] sm:p-5">
                <div className="flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-[var(--bg-surface-muted)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={reference.image} alt={`Captura de la página principal de ${reference.name}`} className="h-full w-full object-contain" loading="lazy" />
                </div>
                <p className="mt-3 font-mono text-[11px] text-[var(--accent-tech)]">Marca independiente</p>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">{reference.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{reference.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
