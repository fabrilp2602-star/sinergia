import type { ProjectItem } from '@/types/content';

export const projectsData: ProjectItem[] = [
  {
    slug: 'energy-engine',
    name: 'EnergyEngine',
    category: 'Tecnología y energía',
    relationshipLabel: 'Sitio corporativo',
    relationship: 'project',
    status: 'active',
    statusLabel: 'En producción',
    summary:
      'Sitio corporativo para una empresa de servicio técnico y diagnóstico de grupos electrógenos industriales en España y Portugal.',
    challenge:
      'Explicar servicios técnicos complejos a jefes de mantenimiento y convertir visitas en solicitudes de diagnóstico.',
    approach:
      'Arquitectura de contenido por servicio, llamadas a la acción hacia diagnóstico y una estética industrial que transmite confianza técnica.',
    deliverables: [
      'Sitio responsive con secciones por servicio y casos de éxito',
      'Llamadas a la acción hacia solicitud de diagnóstico y WhatsApp',
      'SEO técnico base: metadatos, datos estructurados y rendimiento',
    ],
    architectureNotes: [
      'Next.js con renderizado del lado del servidor para carga rápida y buen SEO.',
      'Componentes reutilizables listos para sumar nuevas líneas de servicio.',
    ],
    disclaimer: 'Proyecto diseñado y desarrollado por SinergIA Tech.',
    externalHref: 'https://energyengine.es',
    hasDetailPage: true,
    displayOnHome: true,
    previewVariant: 'energy',
  },
  {
    slug: 'electroformacion',
    name: 'Electroformación',
    category: 'Formación técnica',
    relationshipLabel: 'Plataforma educativa',
    relationship: 'business-line',
    status: 'active',
    statusLabel: 'En producción',
    summary:
      'Plataforma de formación técnica en electricidad, con catálogo de programas, inscripciones por WhatsApp y diseño pensado para el móvil.',
    challenge:
      'Comunicar oferta educativa técnica de forma directa, confiable y fácil de navegar desde cualquier dispositivo.',
    approach:
      'Énfasis en jerarquía editorial limpia, recorridos claros para consultar programas y una experiencia digital sobria orientada a comprensión.',
    deliverables: [
      'Catálogo de programas con fichas claras de contenido y modalidad',
      'Recorridos de inscripción y contacto por WhatsApp',
      'Diseño responsive pensado primero para el teléfono',
    ],
    architectureNotes: [
      'Estructura editorial lista para publicar nuevos programas sin tocar código.',
      'Optimización de velocidad y SEO para búsquedas de cursos técnicos.',
    ],
    disclaimer: 'Proyecto diseñado y desarrollado por SinergIA Tech.',
    externalHref: 'https://electroformacion.com',
    hasDetailPage: true,
    displayOnHome: true,
    previewVariant: 'education',
  },
  {
    slug: 'vermilion',
    name: 'Vermilion',
    category: 'Turismo y reservas',
    relationshipLabel: 'Plataforma de reservas',
    relationship: 'partner',
    status: 'active',
    statusLabel: 'En producción',
    summary:
      'Plataforma de tours privados en Ecuador y Galápagos con reservas, planificador de viaje, reseñas verificadas y contenido en varios idiomas.',
    challenge:
      'Vender experiencias de alto valor a viajeros internacionales que comparan opciones antes de reservar.',
    approach:
      'Fichas de tour con itinerarios, planificador de viaje guiado, prueba social visible (reseñas, licencia de turismo) y blog SEO multilingüe.',
    deliverables: [
      'Catálogo de tours con itinerarios y galerías',
      'Planificador de viaje y captación de leads por WhatsApp',
      'Blog multilingüe optimizado para búsqueda y para asistentes de IA',
    ],
    architectureNotes: [
      'Next.js App Router, Tailwind y animaciones a medida.',
      'Internacionalización en varios idiomas y datos estructurados por tour.',
    ],
    disclaimer: 'Proyecto diseñado y desarrollado por SinergIA Tech.',
    externalHref: 'https://vermilionroutes.com',
    hasDetailPage: true,
    displayOnHome: true,
    previewVariant: 'partner',
  },
  {
    slug: 'nexo-talento',
    name: 'Nexo Talento',
    category: 'Selección de personal',
    relationshipLabel: 'Sitio corporativo',
    relationship: 'partner',
    status: 'active',
    statusLabel: 'En producción',
    summary: 'Sitio para una consultora de selección de talento que conecta empresas con profesionales en España y Latinoamérica, con recorridos separados.',
    challenge: 'Generar confianza en empresas que contratan y, a la vez, atraer candidatos calificados.',
    approach: 'Dos recorridos claros (empresas y candidatos), mensajes de autoridad editorial y contacto directo por WhatsApp.',
    deliverables: ['Sitio responsive con recorridos para empresas y candidatos', 'Contacto directo para empresas y candidatos', 'Identidad visual editorial aplicada a la web'],
    architectureNotes: ['Diseño editorial con tipografía serif y componentes reutilizables.', 'Optimizado para carga rápida en móvil.'],
    disclaimer: 'Proyecto diseñado y desarrollado por SinergIA Tech.',
    externalHref: 'https://www.nexotalento.com',
    hasDetailPage: true,
    displayOnHome: true,
    previewVariant: 'partner',
  },
];

export function getPublicProjects(): ProjectItem[] {
  return projectsData.filter((project) => project.status !== 'unconfirmed');
}

export function getFeaturedProjects(): ProjectItem[] {
  const featuredOrder = ['energy-engine', 'electroformacion', 'vermilion', 'nexo-talento'];
  const publicFeaturedProjects = getPublicProjects().filter(
    (project) => project.displayOnHome && featuredOrder.includes(project.slug),
  );

  return featuredOrder
    .map((slug) => publicFeaturedProjects.find((project) => project.slug === slug))
    .filter((project): project is ProjectItem => project !== undefined);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return getPublicProjects().find((project) => project.slug === slug && project.hasDetailPage);
}
