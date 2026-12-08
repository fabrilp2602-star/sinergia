import type { ProjectItem } from '@/types/content';

export const projectsData: ProjectItem[] = [
  {
    slug: 'energy-engine',
    name: 'EnergyEngine',
    category: 'Tecnología y energía',
    relationshipLabel: 'Proyecto propio',
    relationship: 'project',
    status: 'in-development',
    statusLabel: 'Proyecto en desarrollo',
    summary:
      'Iniciativa tecnológica enfocada en estructurar datos, monitoreo y flujos técnicos alrededor de soluciones energéticas.',
    challenge:
      'Ordenar información técnica y operativa en una experiencia comprensible, modular y preparada para evolucionar junto con requerimientos de campo.',
    approach:
      'Diseño de arquitectura por módulos con visualización conceptual clara, separación entre captura de datos e interfaz de lectura y foco en mantenibilidad.',
    deliverables: [
      'Arquitectura conceptual de producto y flujos de información',
      'Sistema visual técnico orientado a lectura rápida',
      'Estructura modular preparada para integraciones futuras',
    ],
    architectureNotes: [
      'Separación estricta respecto al sitio institucional de SinergIA Tech.',
      'Representación conceptual en esta ficha; la operación y evolución viven en su propio repositorio.',
    ],
    disclaimer:
      'Ficha informativa dentro del portafolio de SinergIA Tech. EnergyEngine mantiene su propia evolución técnica y repositorio independiente.',
    hasDetailPage: true,
    displayOnHome: true,
    previewVariant: 'energy',
  },
  {
    slug: 'electroformacion',
    name: 'Electroformación',
    category: 'Formación técnica',
    relationshipLabel: 'Línea de Formación',
    relationship: 'business-line',
    status: 'active',
    statusLabel: 'Iniciativa del ecosistema',
    summary:
      'Propuesta formativa técnica dentro del eje de educación especializada, orientada a presentar programas con claridad y estructura práctica.',
    challenge:
      'Comunicar oferta educativa técnica de forma directa, confiable y fácil de navegar desde cualquier dispositivo.',
    approach:
      'Énfasis en jerarquía editorial limpia, recorridos claros para consultar programas y una experiencia digital sobria orientada a comprensión.',
    deliverables: [
      'Referencia de claridad funcional y visual para experiencias formativas',
      'Estructura de información centrada en programas y pasos de contacto',
      'Arquitectura web desacoplada del sitio matriz SinergIA Tech',
    ],
    architectureNotes: [
      'Electroformación opera con identidad y espacio web independiente.',
      'SinergIA Tech no reemplaza ni duplica sus aulas o procesos formativos.',
    ],
    disclaimer:
      'Electroformación es una iniciativa con operación y repositorio separados. Su dominio externo se vinculará cuando quede confirmado en la configuración central.',
    hasDetailPage: true,
    displayOnHome: true,
    previewVariant: 'education',
  },
  {
    slug: 'vermilion',
    name: 'Vermilion',
    category: 'Producto digital',
    relationshipLabel: 'Proyecto relacionado',
    relationship: 'partner',
    status: 'active',
    statusLabel: 'Captura real de escritorio y móvil',
    summary:
      'Producto digital del ecosistema presentado con sus vistas reales de escritorio y celular.',
    challenge:
      'Mostrar la experiencia real sin reemplazarla por diagramas o representaciones conceptuales.',
    approach:
      'Capturas responsive y enlaces directos al producto independiente.',
    deliverables: ['Vista de escritorio', 'Vista móvil', 'Referencia externa del producto'],
    architectureNotes: [
      'Vermilion mantiene su propia operación y repositorio.',
    ],
    disclaimer: 'Referencia visual real del producto; la operación permanece en su sitio independiente.',
    externalHref: 'https://vermilionroutes.com',
    hasDetailPage: true,
    displayOnHome: true,
    previewVariant: 'partner',
  },
  {
    slug: 'nexo-talento',
    name: 'Nexo Talento',
    category: 'Producto digital',
    relationshipLabel: 'Proyecto relacionado',
    relationship: 'partner',
    status: 'active',
    statusLabel: 'Captura real de escritorio y móvil',
    summary: 'Plataforma independiente para talento y oportunidades profesionales, mostrada con sus vistas reales.',
    challenge: 'Conectar empresas y talento con una experiencia clara en escritorio y teléfono.',
    approach: 'Capturas responsive y enlace directo al producto independiente.',
    deliverables: ['Vista de escritorio', 'Vista móvil', 'Referencia externa del producto'],
    architectureNotes: ['Nexo Talento mantiene su propia operación y dominio.'],
    disclaimer: 'Referencia visual real del producto; la operación permanece en su sitio independiente.',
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
  return getPublicProjects().filter((project) => project.displayOnHome);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return getPublicProjects().find((project) => project.slug === slug && project.hasDetailPage);
}
