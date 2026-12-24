import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, MessageCircle } from 'lucide-react';
import type { ProjectItem } from '@/types/content';
import { MetaLine } from '@/components/ui/MetaLine';
import { ProjectVisualBlueprint } from '@/components/home/FeaturedProjects/ProjectVisualBlueprint';
import { isSafeExternalUrl } from '@/lib/utils';
import { siteConfig } from '@/lib/site-config';

export const projectImages: Record<string, string> = {
  'energy-engine': '/images/projects/energy-capture-optimized.webp',
  electroformacion: '/images/projects/electro-local-capture-optimized.webp',
  vermilion: '/images/projects/vermilion-live-desktop-optimized.webp',
  'nexo-talento': '/images/projects/nexo-capture-optimized.webp',
};

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--card-shadow)] card-lift">
      {projectImages[project.slug] ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#040e24]">
          <Image
            src={projectImages[project.slug]}
            alt={`Sitio de ${project.name} desarrollado por SinergIA Tech`}
            fill
            sizes="(max-width: 768px) 100vw, 520px"
            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />
          <span className="absolute right-3 bottom-3 rounded-full border border-[#75e8e4]/35 bg-[#020a1c]/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#75e8e4] backdrop-blur">
            En producción
          </span>
        </div>
      ) : (
        <ProjectVisualBlueprint variant={project.previewVariant} title={project.name} />
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <MetaLine
          accentFirst
          items={[project.relationshipLabel, project.category, project.statusLabel]}
        />

        <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--text-primary)]">
          {project.name}
        </h2>

        <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
          {project.hasDetailPage && (
            <Link
              href={`/proyectos/${project.slug}`}
              className="tactile-press inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
            >
              <span>Ver ficha técnica</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
          {isSafeExternalUrl(project.externalHref) && (
            <a
              href={project.externalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              <span>Abrir sitio</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <a
            href={siteConfig.contactChannels.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-press ml-auto inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cotizar similar</span>
          </a>
        </div>
      </div>
    </article>
  );
}
