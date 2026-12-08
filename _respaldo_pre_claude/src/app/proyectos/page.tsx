import { getPublicProjects } from '@/content/projects';
import { ProjectsHero } from './components/ProjectsHero';
import { ProjectCatalog } from './components/ProjectCatalog';
import { HomeContactCta } from '@/components/home/HomeContactCta';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Proyectos',
  description:
    'Portafolio curado e iniciativas del ecosistema SinergIA presentadas con etiquetas claras de estado y relación.',
  path: '/proyectos',
});

export default function ProyectosPage() {
  const projects = getPublicProjects();

  return (
    <>
      <ProjectsHero />
      <ProjectCatalog projects={projects} />
      <HomeContactCta />
    </>
  );
}
