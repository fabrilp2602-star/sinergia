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
import { JarvisBrain } from '@/components/home/Hero/JarvisBrain';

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

  return createPageMetadata({
    title: `Caso ${project.name}: ${project.category.toLowerCase()}`,
    description: project.summary,
    path: `/proyectos/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isElectro = project.slug === 'electroformacion';

  return (
    <article className={isElectro ? 'electro-detail pb-20 sm:pb-28' : 'pt-28 pb-20 sm:pt-34 sm:pb-24'}>
      <Container size={isElectro ? 'wide' : 'narrow'}>
        <Link
          href="/proyectos"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver a proyectos</span>
        </Link>

        <header data-contact-zone="hero" className={isElectro ? 'electro-hero mt-8 grid items-center gap-10 overflow-hidden rounded-[2rem] border border-white/10 px-6 py-10 shadow-2xl shadow-cyan-950/30 sm:px-10 lg:grid-cols-[1.08fr_.92fr] lg:px-14 lg:py-16' : 'mt-8 border-b border-[var(--border-subtle)] pb-8'}>
          <div>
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
          </div>
          {isElectro && <div className="hidden lg:block"><JarvisBrain /></div>}
        </header>

        <div className={isElectro ? 'mt-10 rounded-[2rem] border border-white/10 bg-white/[.04] p-2 shadow-2xl shadow-black/30 sm:p-3' : 'mt-8'}>
          {projectImages[project.slug] ? (
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-2xl shadow-black/30">
              <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src={projectImages[project.slug]}
                  alt={`Sitio de ${project.name} desarrollado por SinergIA Tech`}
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

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <section className={isElectro ? 'electro-panel rounded-3xl p-7 sm:p-9' : 'rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6'}>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              Contexto y reto
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.challenge}
            </p>
          </section>

          <section className={isElectro ? 'electro-panel rounded-3xl p-7 sm:p-9' : 'rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6'}>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              Enfoque arquitectónico
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.approach}
            </p>
          </section>
        </div>

        <section className={isElectro ? 'electro-panel mt-5 rounded-3xl p-7 sm:p-9' : 'mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6'}>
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

        <section className={isElectro ? 'electro-panel mt-5 rounded-3xl p-7 sm:p-9' : 'mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-6'}>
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
