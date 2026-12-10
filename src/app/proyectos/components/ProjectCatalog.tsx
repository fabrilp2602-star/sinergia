'use client';

import { useState } from 'react';
import type { ProjectItem, RelationshipType } from '@/types/content';
import { Container } from '@/components/ui/Container';
import { ProjectCard } from './ProjectCard';
import { cn } from '@/lib/utils';

type RelationshipFilter = 'all' | RelationshipType;

const FILTER_OPTIONS: Array<{ value: RelationshipFilter; label: string }> = [
  { value: 'all', label: 'Todos' },
  { value: 'project', label: 'Proyectos propios' },
  { value: 'business-line', label: 'Líneas del ecosistema' },
  { value: 'partner', label: 'Aliados / relacionados' },
];

export function ProjectCatalog({ projects }: { projects: ProjectItem[] }) {
  const [filter, setFilter] = useState<RelationshipFilter>('all');

  const visibleProjects =
    filter === 'all'
      ? projects
      : projects.filter((project) => project.relationship === filter);

  return (
    <section id="proyectos-listado" aria-label="Listado de proyectos" className="scroll-mt-24 py-18 sm:py-22">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filtrar proyectos por tipo de relación"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.value)}
                  className={cn(
                    'min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                    active
                      ? 'border-[var(--accent-tech)] bg-[var(--accent-tech-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
            Mostrando {visibleProjects.length} de {projects.length} referencias
          </p>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No hay proyectos publicados en esta categoría por el momento.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
