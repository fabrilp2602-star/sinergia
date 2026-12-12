import Link from 'next/link';
import type { ProjectItem } from '@/types/content';
import { MetaLine } from '@/components/ui/MetaLine';
import { ArrowRight } from 'lucide-react';

export const projectImages: Record<string, string> = {
  'energy-engine': '/images/projects/energy-capture-optimized.webp',
  electroformacion: '/images/projects/electro-local-capture-optimized.webp',
  vermilion: '/images/projects/vermilion-live-desktop-optimized.webp',
  'nexo-talento': '/images/projects/nexo-capture-optimized.webp',
};

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Link
      href={`/proyectos/${project.slug}`}
      aria-label={`Ver proyecto ${project.name}`}
      className="group block h-full rounded-2xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] transition-[border-color,transform,box-shadow] duration-200 group-hover:-translate-y-1 group-hover:border-[var(--accent-tech)] group-hover:shadow-[var(--glass-shadow)]">
        <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-surface-muted)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={projectImages[project.slug]}
            alt={`Página de ${project.name}`}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <MetaLine
            accentFirst
            items={[project.relationshipLabel, project.category]}
          />
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            {project.name}
          </h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.summary}
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-tech)]">
            Explorar proyecto
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </article>
    </Link>
  );
}
