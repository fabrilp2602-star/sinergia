import Link from 'next/link';
import type { ProjectItem } from '@/types/content';
import { MetaLine } from '@/components/ui/MetaLine';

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
      <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] transition-[border-color,transform,box-shadow] duration-200 group-hover:-translate-y-1 group-hover:border-[var(--accent-tech)] group-hover:shadow-[var(--glass-shadow)]">
        <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-surface-muted)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={projectImages[project.slug]}
            alt={`Página de ${project.name}`}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg-canvas)] via-[var(--bg-canvas)]/75 to-transparent"
          />
        </div>
        <div className="flex min-h-[13rem] flex-1 flex-col justify-end bg-[var(--bg-canvas)] px-5 pb-5 pt-1 sm:min-h-[14rem] sm:px-6 sm:pb-6 sm:pt-1">
          <MetaLine
            accentFirst
            items={[project.relationshipLabel, project.category]}
          />
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            {project.name}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.summary}
          </p>
        </div>
      </article>
    </Link>
  );
}
