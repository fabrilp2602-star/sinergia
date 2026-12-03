import type { EcosystemCategory, EcosystemEntry } from '@/types/content';

export const ecosystemCategories: EcosystemCategory[] = [
  'Tecnología',
  'Formación',
  'Legal',
  'Protección',
  'Capital',
  'Proyectos y aliados',
];

/**
 * Fuente central del ecosistema SinergIA.
 * Las entradas con status 'unconfirmed' se conservan tipadas pero nunca se renderizan al publico.
 * Solo se incluye href cuando el dominio ha sido explicitamente confirmado.
 */
export const ecosystemEntries: EcosystemEntry[] = [
  {
    id: 'sinergia-tech',
    name: 'SinergIA Tech',
    description:
      'Marca tecnológica matriz enfocada en diseño, ingeniería de software, automatización e inteligencia artificial aplicada.',
    category: 'Tecnología',
    relationship: 'core',
    status: 'active',
    label: 'Sitio actual · Marca tecnológica matriz',
    href: '/',
    displayOnHome: true,
  },
  {
    id: 'energy-engine',
    name: 'EnergyEngine',
    description:
      'Proyecto tecnológico independiente enfocado en estructura técnica y monitoreo vinculado a soluciones energéticas.',
    category: 'Tecnología',
    relationship: 'project',
    status: 'in-development',
    label: 'Proyecto en desarrollo',
    pendingDomainNote: 'Sitio propio pendiente de configuración',
    displayOnHome: true,
  },
  {
    id: 'sinergia-formacion',
    name: 'SinergIA Formación',
    description:
      'Línea enfocada en iniciativas educativas y desarrollo de capacidades, operada con sitios y procesos independientes.',
    category: 'Formación',
    relationship: 'business-line',
    status: 'active',
    label: 'Línea de SinergIA',
    pendingDomainNote: 'Enlace externo pendiente de configuración',
    displayOnHome: true,
  },
  {
    id: 'electroformacion',
    name: 'Electroformación',
    description:
      'Iniciativa de formación técnica con identidad, oferta y plataforma separadas del sitio tecnológico.',
    category: 'Formación',
    relationship: 'business-line',
    status: 'active',
    label: 'Línea de Formación',
    pendingDomainNote: 'Enlace externo pendiente de configuración',
    displayOnHome: true,
  },
  {
    id: 'finix-academy',
    name: 'Finix Academy',
    description:
      'Espacio educativo especializado con operación, marca y contenidos gestionados de forma independiente.',
    category: 'Formación',
    relationship: 'business-line',
    status: 'active',
    label: 'Iniciativa educativa',
    pendingDomainNote: 'Enlace externo pendiente de configuración',
    displayOnHome: true,
  },
  {
    id: 'programas-ingles',
    name: 'Programas de inglés',
    description:
      'Oferta de clases y formación en inglés operada como iniciativa separada dentro del eje de aprendizaje.',
    category: 'Formación',
    relationship: 'business-line',
    status: 'planned',
    label: 'Iniciativa formativa',
    pendingDomainNote: 'Enlace externo pendiente de configuración',
    displayOnHome: true,
  },
  {
    id: 'sinergia-lex',
    name: 'SinergIA Lex',
    description:
      'Línea independiente orientada al ámbito legal. Opera con estructura separada; SinergIA Tech no presta asesoría jurídica.',
    category: 'Legal',
    relationship: 'business-line',
    status: 'active',
    label: 'Línea de SinergIA · Operación independiente',
    pendingDomainNote: 'Dominio propio pendiente de configuración',
    displayOnHome: true,
  },
  {
    id: 'sinergia-seguros',
    name: 'SinergIA Seguros',
    description:
      'Línea independiente vinculada a protección y seguros. Opera fuera de este sitio; SinergIA Tech no intermedia pólizas.',
    category: 'Protección',
    relationship: 'business-line',
    status: 'active',
    label: 'Línea de SinergIA · Operación independiente',
    pendingDomainNote: 'Dominio propio pendiente de configuración',
    displayOnHome: true,
  },
  {
    id: 'sinergia-capital',
    name: 'SinergIA Capital',
    description:
      'Línea independiente enfocada en el ámbito financiero y de capital. SinergIA Tech no ofrece servicios de inversión.',
    category: 'Capital',
    relationship: 'business-line',
    status: 'active',
    label: 'Línea de SinergIA · Operación independiente',
    pendingDomainNote: 'Dominio propio pendiente de configuración',
    displayOnHome: true,
  },
  {
    id: 'smileglow',
    name: 'SmileGlow',
    description:
      'Proyecto relacionado con identidad propia y operación independiente en su dominio dedicado.',
    category: 'Proyectos y aliados',
    relationship: 'partner',
    status: 'partner',
    label: 'Proyecto relacionado · Sitio externo',
    href: 'https://smileglo.sinergia.ing',
    displayOnHome: true,
  },
  {
    id: 'nexo-talento',
    name: 'Nexo Talento',
    description:
      'Marca independiente con operación, repositorio y dominio propios.',
    category: 'Proyectos y aliados',
    relationship: 'independent-brand',
    status: 'unconfirmed',
    label: 'Marca independiente',
    pendingDomainNote: 'Pendiente de confirmación de enlace',
    displayOnHome: false,
  },
  {
    id: 'vermilion',
    name: 'Vermilion',
    description:
      'Marca independiente con operación, repositorio y dominio propios.',
    category: 'Proyectos y aliados',
    relationship: 'independent-brand',
    status: 'unconfirmed',
    label: 'Marca independiente',
    pendingDomainNote: 'Pendiente de confirmación de enlace',
    displayOnHome: false,
  },
  {
    id: 'modulares-gm',
    name: 'Modulares GM',
    description:
      'Marca independiente con operación, repositorio y dominio propios.',
    category: 'Proyectos y aliados',
    relationship: 'independent-brand',
    status: 'unconfirmed',
    label: 'Marca independiente',
    pendingDomainNote: 'Pendiente de confirmación de enlace',
    displayOnHome: false,
  },
  {
    id: 'interbateris',
    name: 'Interbateris',
    description:
      'Marca independiente con operación, repositorio y dominio propios.',
    category: 'Proyectos y aliados',
    relationship: 'independent-brand',
    status: 'unconfirmed',
    label: 'Marca independiente',
    pendingDomainNote: 'Pendiente de confirmación de enlace',
    displayOnHome: false,
  },
];

export function getPublicEcosystemEntries(): EcosystemEntry[] {
  return ecosystemEntries.filter(
    (entry) => entry.status !== 'unconfirmed' && entry.displayOnHome
  );
}
