import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '@/types/content';
import { MetaLine } from '@/components/ui/MetaLine';
import { ProjectVisualBlueprint } from '@/components/home/FeaturedProjects/ProjectVisualBlueprint';
import { isSafeExternalUrl } from '@/lib/utils';

const projectImages: Record<string, { desktop: string; mobile?: string }> = {
  'energy-engine': { desktop: '/images/projects/energy-capture.png' },
  electroformacion: { desktop: '/images/projects/electro-local-capture.png', mobile: '/images/projects/electro-mobile.png' },
  vermilion: { desktop: '/images/projects/vermilion-live-desktop.png', mobile: '/images/projects/vermilion-live-mobile.png' },
  'nexo-talento': { desktop: '/images/projects/nexo-capture.png', mobile: '/images/projects/nexo-mobile.jpg' },
};

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-[border-color] duration-150 hover:border-[var(--border-strong)] sm:p-6">
      {projectImages[project.slug] ? (
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
          <picture>
            {projectImages[project.slug].mobile && <source media="(max-width: 767px)" srcSet={projectImages[project.slug].mobile} />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={projectImages[project.slug].desktop} alt={`Captura real de ${project.name} en escritorio`} className="h-full w-full object-cover object-top" loading="lazy" />
          </picture>
          <span className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-slate-950/75 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur">Vista real</span>
        </div>
      ) : <ProjectVisualBlueprint variant={project.previewVariant} title={project.name} />}

      <div className="mt-5 flex flex-1 flex-col">
        <MetaLine
          accentFirst
          items={[project.relationshipLabel, project.category, project.statusLabel]}
        />

        <h2 className="mt-2.5 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          {project.name}
        </h2>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
          {project.disclaimer}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-4">
          {project.hasDetailPage && (
            <Link
              href={`/proyectos/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-tech)]"
            >
              <span>Ver ficha completa</span>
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
  );
}
