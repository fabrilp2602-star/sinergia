import type { PrincipleItem, ProcessStepItem } from '@/types/content';

export const brandContent = {
  name: 'SinergIA Tech',
  domain: 'sinergia.ing',
  tagline: 'De la idea al sistema. Del sistema al crecimiento.',
  positioning:
    'SinergIA Tech conecta tecnología, estrategia e innovación para convertir ideas y necesidades empresariales en soluciones digitales reales.',
  hero: {
    eyebrow: 'Estudio de software y automatización · Ecuador',
    headlineLine1: 'Tecnología útil para',
    headlineLine2: 'hacer crecer tu negocio.',
    subtitle:
      'Diseñamos sitios web y conectamos procesos con software e inteligencia artificial para ayudar a empresas en Ecuador a trabajar y vender con más claridad.',
    primaryCta: {
      label: 'Cotiza por WhatsApp',
      href: 'https://wa.me/593958839655?text=Hola%20SinergIA%20Tech%2C%20quiero%20consultar%20mi%20proyecto',
    },
    secondaryCta: {
      label: 'Cuéntanos tu proyecto',
      href: '/contacto#formulario-contacto',
    },
    entryLink: {
      label: '¿Empiezas desde cero? Tu landing profesional desde USD 50',
      href: '/#oferta-inicial',
    },
  },
  problemsSolved: {
    eyebrow: 'Qué resolvemos',
    title: 'Tecnología práctica para el punto exacto donde estás hoy',
    description:
      'No ofrecemos una lista de servicios desconectados. Acompañamos la evolución de tu operación, desde una primera presencia digital hasta plataformas conectadas.',
    items: [
      {
        index: '01',
        title: 'Una idea que necesita tomar forma real',
        description:
          'Convertimos un concepto en una primera versión clara, navegable y útil para validar interés antes de invertir de más.',
      },
      {
        index: '02',
        title: 'Una presencia digital que represente bien tu trabajo',
        description:
          'Construimos sitios rápidos, ordenados y fáciles de mantener que explican qué haces y facilitan el contacto comercial.',
      },
      {
        index: '03',
        title: 'Procesos manuales que consumen tiempo todos los días',
        description:
          'Diseñamos flujos automatizados que reducen tareas repetitivas, errores de captura y cuellos de botella operativos.',
      },
      {
        index: '04',
        title: 'Datos, herramientas y equipos que no conversan entre sí',
        description:
          'Conectamos formularios, bases de datos, tableros y sistemas internos para que la información fluya en un solo lugar.',
      },
      {
        index: '05',
        title: 'Una plataforma propia que exige diseño e ingeniería',
        description:
          'Diseñamos y desarrollamos aplicaciones web a medida con foco en legibilidad, accesibilidad, rendimiento y mantenibilidad.',
      },
      {
        index: '06',
        title: 'Experiencia interna para equipos en crecimiento',
        description:
          'Creamos portales, herramientas internas y asistentes de apoyo que simplifican la operación diaria del equipo.',
      },
    ],
  },
  process: {
    eyebrow: 'Cómo trabajamos',
    title: 'Un proceso claro, por etapas verificables',
    description:
      'Cada fase deja definiciones concretas para que sepas qué se está construyendo, por qué se toma cada decisión y cómo evoluciona el alcance.',
    steps: [
      {
        step: '01',
        title: 'Entendemos el reto',
        summary:
          'Escuchamos el contexto de negocio, los objetivos reales y las restricciones de tiempo, presupuesto y operación.',
        output: 'Diagnóstico y mapa de prioridades',
      },
      {
        step: '02',
        title: 'Definimos el alcance',
        summary:
          'Acordamos qué entra en la primera entrega y qué puede escalar después, sin promesas ambiguas ni costos ocultos.',
        output: 'Propuesta de alcance y arquitectura inicial',
      },
      {
        step: '03',
        title: 'Diseñamos la experiencia',
        summary:
          'Estructuramos navegación, contenido, sistema visual y flujos interactivos pensando en desktop y móvil desde el inicio.',
        output: 'Sistema visual y estructura funcional',
      },
      {
        step: '04',
        title: 'Construimos y conectamos',
        summary:
          'Desarrollamos con código modular, accesible y preparado para integrarse con herramientas, datos o automatizaciones.',
        output: 'Implementación probada en entorno de revisión',
      },
      {
        step: '05',
        title: 'Mejoramos con evidencia',
        summary:
          'Medimos cómo responden las personas y ajustamos iteraciones con base en uso real, no en suposiciones.',
        output: 'Plan de evolución y siguientes iteraciones',
      },
    ] satisfies ProcessStepItem[],
  },
  principles: [
    {
      index: '01',
      title: 'Claridad antes que complejidad',
      description:
        'La mejor arquitectura es la que resuelve el problema concreto y se puede explicar sin jerga innecesaria.',
    },
    {
      index: '02',
      title: 'Empezar pequeño, diseñar para crecer',
      description:
        'Una landing inicial bien hecha puede ser el primer paso hacia una plataforma completa si desde el principio tiene base limpia.',
    },
    {
      index: '03',
      title: 'Honestidad técnica y comercial',
      description:
        'Delimitamos con transparencia qué incluye cada entrega, qué queda fuera y qué decisiones conviene postergar.',
    },
    {
      index: '04',
      title: 'Diseño e ingeniería en la misma mesa',
      description:
        'Tratamos la tipografía, el movimiento, la accesibilidad y el rendimiento como parte de la ingeniería del producto.',
    },
  ] satisfies PrincipleItem[],
  contactOptions: {
    interests: [
      { value: 'presencia-inicial', label: 'Presencia digital inicial (desde USD 50)' },
      { value: 'sitio-corporativo', label: 'Sitio web corporativo o producto digital' },
      { value: 'software-medida', label: 'Software o plataforma a medida' },
      { value: 'automatizacion', label: 'Automatización de procesos e integraciones' },
      { value: 'ia-aplicada', label: 'Inteligencia artificial aplicada' },
      { value: 'diseno-ux', label: 'Diseño de producto y UX' },
      { value: 'otra-consulta', label: 'Otra consulta tecnológica' },
    ],
    budgetRanges: [
      { value: '', label: 'Prefiero definirlo en conversación' },
      { value: '50-250', label: 'USD 50 – USD 250' },
      { value: '250-1000', label: 'USD 250 – USD 1,000' },
      { value: '1000-3500', label: 'USD 1,000 – USD 3,500' },
      { value: '3500+', label: 'Más de USD 3,500' },
    ],
  },
} as const;
