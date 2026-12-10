import type { EntryOfferContent } from '@/types/content';

export const entryOfferContent: EntryOfferContent = {
  eyebrow: 'Punto de partida',
  title: 'Una presencia digital clara para empezar.',
  priceLabel: 'Desde USD 50',
  priceNote: 'Alcance inicial · Proyectos a medida se cotizan por separado',
  summary:
    'Un sitio web sencillo para explicar qué ofrece tu negocio y facilitar que tus clientes te contacten.',
  includedTitle: 'Incluye',
  included: [
    'Un sitio de una página, adaptado a celulares y computadoras.',
    'Diseño visual alineado con tu marca y basado en el contenido que nos entregues.',
    'Un botón de contacto al canal que acordemos.',
    'Alojamiento web durante el primer año.',
    'Publicación cuando estén listos el dominio, el contenido y los accesos necesarios.',
    'Una ronda de ajustes menores antes de la entrega.',
  ],
  excludedTitle: 'Se cotiza por separado',
  excluded: [
    'La compra y renovación del dominio; el alojamiento web desde el segundo año.',
    'Mantenimiento mensual, soporte continuo y cambios adicionales.',
    'Fotografía, video, redacción desde cero o creación de identidad visual.',
    'Publicidad, analítica avanzada e integraciones con otros servicios.',
    'Tiendas en línea, paneles de administración y automatizaciones.',
  ],
  scaleNote:
    '¿Necesitas más páginas o funciones? Cuéntanos qué quieres lograr y cotizamos una solución a tu medida.',
  ctaLabel: 'Consultar por la opción inicial',
  ctaHref: '/contacto?interes=presencia-inicial#formulario-contacto',
};
