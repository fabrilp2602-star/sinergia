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
  ogImage: '/images/og/sinergia-og.png',
  /**
   * Canales externos pendientes de confirmacion oficial.
   * Mantener en null hasta definir cuentas corporativas definitivas para evitar datos inventados.
   */
  contactChannels: {
    email: null as string | null,
    phone: '+593 95 883 9655' as string | null,
    whatsapp: 'https://wa.me/593958839655?text=Hola%20SinergIA%20Tech%2C%20quiero%20consultar%20mi%20proyecto',
    location: null as string | null,
    social: [] as Array<{ label: string; href: string }>,
  },
  /**
   * Estado actual del formulario de contacto.
   * La API de contacto aún no tiene persistencia duradera confirmada en producción.
   */
  contactBackendConnected: false,
} as const;
