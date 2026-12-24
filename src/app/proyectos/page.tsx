import { getPublicProjects } from '@/content/projects';
import { ProjectsHero } from './components/ProjectsHero';
import { ProjectCatalog } from './components/ProjectCatalog';
import { FinalCtaFlagship } from '@/components/home/flagship/FinalCtaFlagship';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Portafolio de Sitios Web y Sistemas IA',
  description:
    'Portafolio real de páginas web, plataformas de reservas y sistemas empresariales desarrollados por SinergIA Tech en producción para Ecuador y España.',
  path: '/proyectos',
});

export default function ProyectosPage() {
  const projects = getPublicProjects();

  return (
    <>
      <ProjectsHero />
      <ProjectCatalog projects={projects} />
      <FinalCtaFlagship />
    </>
  );
}
