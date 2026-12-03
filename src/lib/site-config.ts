export const siteConfig = {
  brandName: 'SinergIA Tech',
  domain: 'sinergia.ing',
  baseUrl: 'https://sinergia.ing',
  locale: 'es_419',
  language: 'es',
  titleTemplate: '%s | SinergIA Tech',
  defaultTitle: 'SinergIA Tech — De la idea al sistema. Del sistema al crecimiento.',
  defaultDescription:
    'Diseñamos y construimos sitios web, plataformas, automatizaciones e inteligencia artificial aplicada para personas y empresas que quieren avanzar con claridad.',
  ogImage: '/images/og/sinergia-og.svg',
  /**
   * Canales externos pendientes de confirmacion oficial.
   * Mantener en null hasta definir cuentas corporativas definitivas para evitar datos inventados.
   */
  contactChannels: {
    email: null as string | null,
    phone: null as string | null,
    location: null as string | null,
    social: [] as Array<{ label: string; href: string }>,
  },
  /**
   * Estado actual del formulario de contacto.
   * Conectado a /api/contact con persistencia CRM y triaje IA server-side.
   */
  contactBackendConnected: true,
} as const;
