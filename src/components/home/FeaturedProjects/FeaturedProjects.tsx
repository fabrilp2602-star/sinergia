import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getFeaturedProjects } from '@/content/projects';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MetaLine } from '@/components/ui/MetaLine';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { ProjectVisualBlueprint } from './ProjectVisualBlueprint';

const projectImages: Record<string, string> = {
  'energy-engine': '/images/projects/energy-capture-optimized.webp',
  electroformacion: '/images/projects/electro-local-capture-optimized.webp',
  vermilion: '/images/projects/vermilion-live-desktop-optimized.webp',
  'nexo-talento': '/images/projects/nexo-capture-optimized.webp',
};

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section
      id="proyectos"
      aria-labelledby="titulo-proyectos"
      className="projects-home border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Proyectos principales"
              title="Experiencias digitales diseñadas para cada negocio"
              description="Una selección de plataformas y sitios creados para comunicar mejor, facilitar tareas y conectar con sus usuarios."
            />
          </Reveal>
          <Reveal className="shrink-0">
            <LinkButton href="/proyectos" variant="secondary">
              <span>Explorar portafolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:gap-7">
          {projects.map((project, idx) => (
            <Reveal key={project.slug} delayMs={idx * 45}>
              <Link
                href={`/proyectos/${project.slug}`}
                aria-label={`Ver proyecto ${project.name}`}
                className="group block h-full rounded-2xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[border-color,transform,box-shadow] duration-200 group-hover:-translate-y-1 group-hover:border-[var(--accent-tech)] group-hover:shadow-[var(--glass-shadow)]">
                  {projectImages[project.slug] ? (
                    <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-surface-muted)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={projectImages[project.slug]} alt={`Página de ${project.name}`} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" loading="lazy" />
                    </div>
                  ) : <ProjectVisualBlueprint
                    variant={project.previewVariant}
                    title={project.name}
                  />}

                <div className="flex flex-1 flex-col p-5 sm:p-6">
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

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-tech)]">
                    Explorar proyecto <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
