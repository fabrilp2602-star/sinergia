import type { ServiceCapability } from '@/types/content';

export const serviceCapabilities: ServiceCapability[] = [
  {
    id: 'experiencias-digitales',
    index: '01',
    title: 'Aplicaciones web y experiencias digitales',
    shortTitle: 'Aplicaciones web',
    problem:
      'Empresas y proyectos con una oferta sólida pero sin un sitio claro, rápido o responsive que explique su propuesta y capture oportunidades.',
    deliverable:
      'Sitio institucional o landing de conversión en arquitectura moderna, accesible y lista para crecer.',
    summary:
      'Diseñamos y desarrollamos aplicaciones web, sitios y experiencias digitales con dirección de arte precisa, velocidad real y estructura preparada para evolucionar junto al negocio.',
    details: [
      'Arquitectura de información enfocada en claridad comercial y lectura rápida.',
      'Diseño responsive real pensado para móvil, tablet y pantallas amplias.',
      'Optimización de rendimiento, SEO técnico base y accesibilidad WCAG 2.2 AA.',
      'Código modular fácil de mantener y ampliar en fases posteriores.',
    ],
    idealFor: 'Empresas en crecimiento, lanzamientos, servicios profesionales y primeras presencias digitales.',
    demoType: 'web-preview',
    featuredSpan: 'wide',
    accent: 'tech',
  },
  {
    id: 'automatizacion',
    index: '02',
    title: 'Automatización de procesos',
    shortTitle: 'Automatización',
    problem:
      'Equipos atrapados copiando datos entre hojas de cálculo, correos, formularios y mensajería con alto margen de error manual.',
    deliverable:
      'Flujos automatizados con reglas claras, validaciones, trazabilidad y alertas ante excepciones.',
    summary:
      'Conectamos disparadores, validaciones y acciones repetitivas para liberar tiempo operativo y reducir errores cotidianos.',
    details: [
      'Mapeo del proceso actual antes de automatizar para no replicar fricciones.',
      'Orquestación entre formularios, bases de datos, notificaciones y reportes.',
      'Control de estados, reintentos y registros claros para auditoría.',
      'Documentación de operación para que tu equipo no dependa de cajas negras.',
    ],
    idealFor: 'Equipos administrativos, comerciales y operativos con tareas repetitivas de alto volumen.',
    demoType: 'automation-pipeline',
    featuredSpan: 'standard',
    accent: 'energy',
  },
  {
    id: 'software-a-medida',
    index: '03',
    title: 'Software y plataformas a medida',
    shortTitle: 'Software a medida',
    problem:
      'Herramientas genéricas que obligan a adaptar el negocio al software en lugar de respaldar la lógica propia de tu operación.',
    deliverable:
      'Aplicación web modular con flujos específicos, roles definidos y base técnica mantenible.',
    summary:
      'Diseñamos e implementamos plataformas internas, portales y productos digitales a partir de requerimientos reales.',
    details: [
      'Modelado claro de entidades, permisos y reglas de negocio.',
      'Interfaces enfocadas en eficiencia para usuarios frecuentes.',
      'Arquitectura escalable por fases para validar antes de expandir.',
      'Buenas prácticas de seguridad desde el diseño de rutas y validaciones.',
    ],
    idealFor: 'Operaciones con reglas propias, portales de clientes, gestión interna y productos SaaS.',
    demoType: 'software-schema',
    featuredSpan: 'standard',
    accent: 'tech',
  },
  {
    id: 'ia-aplicada',
    index: '04',
    title: 'Inteligencia artificial aplicada',
    shortTitle: 'IA aplicada',
    problem:
      'Interés en adoptar IA sin casos de uso definidos, con riesgo de invertir en demos llamativas que no aportan valor operativo.',
    deliverable:
      'Asistentes internos, clasificación asistida, extracción estructurada o flujos de apoyo integrados al trabajo diario.',
    summary:
      'Aplicamos IA donde realmente mejora velocidad, criterio o consistencia, siempre con supervisión humana y límites claros.',
    details: [
      'Evaluación honesta de si el problema requiere IA o una regla determinista.',
      'Clasificación de solicitudes, síntesis de documentos y apoyo al equipo.',
      'Controles de privacidad, validación de salidas y manejo explícito de errores.',
      'Integración directa con tus flujos existentes sin sobrecargar al usuario.',
    ],
    idealFor: 'Equipos que gestionan grandes volúmenes de consultas, documentación o análisis recurrente.',
    demoType: 'ai-triage',
    featuredSpan: 'wide',
    accent: 'ai',
  },
  {
    id: 'diseno-producto',
    index: '05',
    title: 'Diseño de producto y UX',
    shortTitle: 'Diseño UX',
    problem:
      'Interfaces confusas, sistemas fragmentados o ideas complejas que los usuarios no logran entender ni adoptar con fluidez.',
    deliverable:
      'Arquitectura de flujos, sistema de componentes reutilizable y prototipos verificables.',
    summary:
      'Traducimos procesos complejos en interfaces claras, coherentes y cómodas de usar en cualquier pantalla.',
    details: [
      'Estructura de navegación y jerarquía de contenido orientada a tareas.',
      'Sistemas de diseño basados en tokens con soporte real de modo claro y oscuro.',
      'Microinteracciones con propósito que confirman estado y guían decisiones.',
      'Revisión de contraste, foco por teclado y legibilidad responsive.',
    ],
    idealFor: 'Productos digitales en reestructuración, plataformas técnicas y lanzamientos nuevos.',
    demoType: 'ux-system',
    featuredSpan: 'standard',
    accent: 'ai',
  },
  {
    id: 'analitica-integracion',
    index: '06',
    title: 'Analítica e integración de sistemas',
    shortTitle: 'Integración y datos',
    problem:
      'Información repartida en múltiples herramientas que impide tener una vista confiable para decidir con rapidez.',
    deliverable:
      'Conectores, normalización de datos y tableros enfocados en indicadores accionables.',
    summary:
      'Unimos fuentes dispersas y ordenamos la estructura de datos para dar visibilidad clara sobre la operación.',
    details: [
      'Integración segura mediante APIs y sincronización controlada.',
      'Normalización de registros para evitar duplicados e inconsistencias.',
      'Vistas ejecutivas y operativas sin sobrecarga visual.',
      'Base preparada para crecimiento gradual sin reescribir todo el sistema.',
    ],
    idealFor: 'Organizaciones que ya operan varias herramientas digitales y necesitan orden y visibilidad.',
    demoType: 'integration-hub',
    featuredSpan: 'wide',
    accent: 'energy',
  },
];
