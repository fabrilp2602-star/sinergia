import type { MetadataRoute } from 'next';
import { getPublicProjects } from '@/content/projects';
import { siteConfig } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/servicios',
    '/proyectos',
    '/pagos',
    '/nosotros',
    '/contacto',
    '/privacidad',
    '/terminos',
  ].map((route) => ({
    url: `${siteConfig.baseUrl}${route}`,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const projectRoutes = getPublicProjects()
    .filter((project) => project.hasDetailPage)
    .map((project) => ({
      url: `${siteConfig.baseUrl}/proyectos/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  return [...staticRoutes, ...projectRoutes];
}
