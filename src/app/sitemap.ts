import type { MetadataRoute } from 'next';
import { getPublicProjects } from '@/content/projects';
import { siteConfig } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  // Rutas que pueden indexarse; /pagos es transaccional y usa noindex.
  const highPriorityRoutes = [
    { path: '', priority: 1.0, freq: 'weekly' as const },
    { path: '/contacto', priority: 0.95, freq: 'weekly' as const },
    { path: '/servicios', priority: 0.9, freq: 'monthly' as const },
  ].map(({ path, priority, freq }) => ({
    url: `${siteConfig.baseUrl}${path}`,
    changeFrequency: freq,
    priority,
  }));

  // Rutas secundarias
  const secondaryRoutes = [
    '/proyectos',
    '/nosotros',
    '/privacidad',
    '/terminos',
  ].map((route) => ({
    url: `${siteConfig.baseUrl}${route}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Páginas de proyectos individuales
  const projectRoutes = getPublicProjects()
    .filter((project) => project.hasDetailPage)
    .map((project) => ({
      url: `${siteConfig.baseUrl}/proyectos/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    }));

  return [...highPriorityRoutes, ...secondaryRoutes, ...projectRoutes];
}
