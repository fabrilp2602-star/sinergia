import { getPublicProjects } from '@/content/projects';
import { ProjectsHero } from './components/ProjectsHero';
import { ProjectCatalog } from './components/ProjectCatalog';
import { HomeContactCta } from '@/components/home/HomeContactCta';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Proyectos web y software en Ecuador',
  description:
    'Sitios, plataformas de reservas y sistemas en producción para turismo, energía, formación y selección de talento. Mira el reto, la solución y la tecnología.',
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
