import type { ProjectItem } from '@/types/content';
import { Container } from '@/components/ui/Container';
import { ProjectCard } from './ProjectCard';

export function ProjectCatalog({ projects }: { projects: ProjectItem[] }) {
  return (
    <section
      id="proyectos-listado"
      aria-label="Catálogo de proyectos"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20"
    >
      <Container>
        <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-tech)]">
              Selección de proyectos
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Cuatro productos. Cuatro retos distintos.
            </h2>
          </div>
          <span className="hidden font-mono text-sm text-[var(--text-muted)] sm:block">01 — 04</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:gap-7">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
