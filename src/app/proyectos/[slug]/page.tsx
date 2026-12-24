import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getProjectBySlug, getPublicProjects } from '@/content/projects';
import { createPageMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { MetaLine } from '@/components/ui/MetaLine';
import { LinkButton } from '@/components/ui/Button';
import Image from 'next/image';
import { ProjectVisualBlueprint } from '@/components/home/FeaturedProjects/ProjectVisualBlueprint';
import { projectImages } from '../components/ProjectCard';
import { isSafeExternalUrl } from '@/lib/utils';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublicProjects()
    .filter((project) => project.hasDetailPage)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return createPageMetadata({
      title: 'Proyecto no encontrado',
      description: 'La ficha solicitada no está disponible.',
      path: `/proyectos/${slug}`,
      noIndex: true,
    });
  }

  const rawDesc = `${project.summary} Caso real desarrollado por SinergIA Tech.`;
  const seoDesc =
    rawDesc.length <= 158
      ? rawDesc
      : `${rawDesc.slice(0, rawDesc.lastIndexOf(' ', 155)).replace(/[,.;:]+$/, '')}.`;

  return createPageMetadata({
    title: `Caso ${project.name}: ${project.category.toLowerCase()}`,
    description: seoDesc,
    path: `/proyectos/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="pt-28 pb-20 sm:pt-34 sm:pb-24">
      <Container size="narrow">
        <Link
          href="/proyectos"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver a proyectos</span>
        </Link>

        <header className="mt-8 border-b border-[var(--border-subtle)] pb-8">
          <MetaLine
            accentFirst
            items={[project.relationshipLabel, project.category, project.statusLabel]}
          />
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-tight text-[var(--text-primary)]">
            {project.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.summary}
          </p>

          {isSafeExternalUrl(project.externalHref) && (
            <div className="mt-6">
              <LinkButton href={project.externalHref!} external variant="secondary" size="sm">
                <span>Explorar sitio externo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          )}
        </header>

        <div className="mt-8">
          {projectImages[project.slug] ? (
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#040e24] shadow-[var(--card-shadow-hover)]">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#071636] px-4 py-2.5">
                <span className="font-mono text-xs text-[#bdd4ec]">{project.name}</span>
                <span className="font-mono text-[10px] font-semibold text-[#75e8e4] uppercase">
                  {project.statusLabel}
                </span>
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src={projectImages[project.slug]}
                  alt={`Captura completa del sitio web ${project.name} desarrollado por SinergIA Tech`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="object-contain"
                />
              </div>
            </div>
          ) : (
            <ProjectVisualBlueprint variant={project.previewVariant} title={project.name} />
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              Contexto y reto
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.challenge}
            </p>
          </section>

          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              Enfoque arquitectónico
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.approach}
            </p>
          </section>
        </div>

        <section className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
            Elementos destacados del enfoque
          </h2>
          <ul className="mt-4 space-y-2.5">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-energy)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-6">
          <h2 className="font-mono text-xs font-medium text-[var(--text-primary)]">
            Tecnología y alcance
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.disclaimer}
          </p>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            {project.architectureNotes.map((note) => (
              <li key={note}>· {note}</li>
            ))}
          </ul>
        </section>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
          <p className="text-sm text-[var(--text-secondary)]">
            ¿Buscas construir una arquitectura similar para tu empresa o proyecto?
          </p>
          <LinkButton href="/contacto" size="md">
            <span>Conversar sobre tu proyecto</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </div>
      </Container>
    </article>
  );
}
