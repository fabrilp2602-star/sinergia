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
    slug: 'finix-academy',
    name: 'Finix Academy',
    category: 'Formación especializada',
    relationshipLabel: 'Línea de Formación',
    relationship: 'business-line',
    status: 'active',
    statusLabel: 'Iniciativa del ecosistema',
    summary:
      'Iniciativa educativa con identidad propia orientada a estructurar aprendizaje práctico en entornos digitales ordenados.',
    challenge:
      'Organizar contenidos, rutas de aprendizaje y comunicación institucional sin abrumar al estudiante ni fragmentar la experiencia.',
    approach:
      'Diseño centrado en legibilidad, ritmo editorial y escalabilidad de módulos formativos en su plataforma independiente.',
    deliverables: [
      'Conceptualización de estructura digital orientada a aprendizaje',
      'Criterios de diseño responsive y navegación simplificada',
      'Separación clara de marca dentro del ecosistema SinergIA',
    ],
    architectureNotes: [
      'Finix Academy mantiene su propia operación y oferta académica fuera de sinergia.ing.',
      'SinergIA Tech presenta aquí únicamente su referencia dentro del ecosistema.',
    ],
    disclaimer:
      'Finix Academy opera de forma independiente. SinergIA Tech no presta servicios educativos regulados en nombre de esta entidad.',
    hasDetailPage: true,
    displayOnHome: true,
    previewVariant: 'academy',
  },
  {
    slug: 'smileglow',
    name: 'SmileGlow',
    category: 'Proyecto relacionado',
    relationshipLabel: 'Aliado / Proyecto relacionado',
    relationship: 'partner',
    status: 'partner',
    statusLabel: 'Sitio externo del ecosistema',
    summary:
      'Proyecto relacionado con presencia independiente en su propio subdominio, enfocado en una experiencia digital dedicada a su audiencia.',
    challenge:
      'Ofrecer una presencia especializada e independiente sin mezclar identidad, audiencias ni operación con la marca tecnológica matriz.',
    approach:
      'Desacoplamiento completo de dominio y experiencia, manteniendo únicamente referencia contextual desde el ecosistema de SinergIA Tech.',
    deliverables: [
      'Separación de arquitectura y dominio dedicado',
      'Identidad y recorrido independientes del sitio corporativo',
      'Referencia limpia dentro del mapa del ecosistema',
    ],
    architectureNotes: [
      'Dominio referido en documentación: smileglo.sinergia.ing.',
      'Ninguna funcionalidad interna de SmileGlow se duplica dentro de este repositorio.',
    ],
    disclaimer:
      'SmileGlow mantiene operación y sitio propio. El enlace externo apunta a su dominio independiente.',
    externalHref: 'https://smileglo.sinergia.ing',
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
