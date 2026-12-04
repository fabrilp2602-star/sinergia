import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getFeaturedProjects } from '@/content/projects';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MetaLine } from '@/components/ui/MetaLine';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { ProjectVisualBlueprint } from './ProjectVisualBlueprint';
import { isSafeExternalUrl } from '@/lib/utils';

const projectImages: Record<string, string> = {
  'energy-engine': '/images/projects/energyengine.webp',
  electroformacion: '/images/projects/electroformacion.png',
  smileglow: '/images/projects/smileglow.jpg',
};

export function FeaturedProjects() {
  const projects = getFeaturedProjects().slice(0, 2);
  const references = [
    { name: 'Nexo Talento', href: 'https://www.nexotalento.com', image: '/images/ecosystem/nexotalento.png', description: 'Plataforma independiente dedicada al talento y las oportunidades profesionales.' },
    { name: 'Modulares GM', href: 'https://www.modularesgm.com', image: '/images/ecosystem/modulares.png', description: 'Marca independiente especializada en diseño, construcción y mobiliario.' },
  ];

  return (
    <section
      id="proyectos"
      aria-labelledby="titulo-proyectos"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Proyectos e iniciativas"
              title="Referencias reales del ecosistema, con relaciones claras"
              description="Cada iniciativa mantiene su alcance, marca y repositorio propio. Aquí presentamos su relación con SinergIA Tech sin atribuir métricas ni capturas ficticias."
            />
          </Reveal>
          <Reveal className="shrink-0">
            <LinkButton href="/proyectos" variant="secondary">
              <span>Explorar portafolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, idx) => (
            <Reveal key={project.slug} delayMs={idx * 45}>
              <article className="flex h-full flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-[border-color] duration-150 hover:border-[var(--border-strong)] sm:p-6">
                {projectImages[project.slug] ? (
                  <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] aspect-[16/10] bg-[var(--bg-surface-muted)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={projectImages[project.slug]} alt={`Imagen del proyecto ${project.name}`} className="h-full w-full object-cover" loading="lazy" />
                  </div>
                ) : <ProjectVisualBlueprint
                  variant={project.previewVariant}
                  title={project.name}
                />}

                <div className="mt-5 flex flex-1 flex-col">
                  <MetaLine
                    accentFirst
                    items={[project.relationshipLabel, project.statusLabel]}
                  />

                  <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {project.name}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-4">
                    {project.hasDetailPage && (
                      <Link
                        href={`/proyectos/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-tech)]"
                      >
                        <span>Ver ficha técnica</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}

                    {isSafeExternalUrl(project.externalHref) && (
                      <a
                        href={project.externalHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-tech)]"
                      >
                        <span>Explorar sitio externo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
          {references.map((reference) => (
            <article key={reference.name} className="flex h-full flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
              <div className="flex aspect-[16/10] items-center justify-center rounded-lg bg-white p-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={reference.image} alt={`Logo de ${reference.name}`} className="max-h-32 max-w-[75%] object-contain" />
              </div>
              <p className="mt-5 font-mono text-xs text-[var(--accent-tech)]">Marca independiente</p>
              <h3 className="mt-2.5 text-xl font-semibold text-[var(--text-primary)]">{reference.name}</h3>
              <p className="mt-2.5 flex-1 text-sm text-[var(--text-secondary)]">{reference.description}</p>
              <a className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-sm font-medium text-[var(--text-primary)]" href={reference.href} target="_blank" rel="noopener noreferrer">Visitar sitio ↗</a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
