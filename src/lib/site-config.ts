export const siteConfig = {
  brandName: 'SinergIA Tech',
  domain: 'sinergia.ing',
  baseUrl: 'https://www.sinergia.ing',
  locale: 'es_419',
  language: 'es',
  titleTemplate: 'SinergIA Tech | %s',
  defaultTitle: 'SinergIA Tech — Sitios web, software y automatización',
  defaultDescription:
    'Diseño web, automatización de procesos y soluciones de inteligencia artificial para empresas en Ecuador.',
  ogImage: '/images/og/sinergia-og-v4.png',
  /**
   * Canales externos pendientes de confirmacion oficial.
   * Mantener en null hasta definir cuentas corporativas definitivas para evitar datos inventados.
   */
  contactChannels: {
    email: null as string | null,
    phone: '+593 95 883 9655' as string | null,
    whatsapp: 'https://wa.me/593958839655?text=Hola%20SinergIA%20Tech%2C%20quiero%20consultar%20mi%20proyecto',
    location: null as string | null,
    // Solo cuentas verificadas como propias
    social: [
      { label: 'Facebook', href: 'https://www.facebook.com/people/Sinergia-Tech/61597567251249/' },
      { label: 'Instagram', href: 'https://www.instagram.com/sinergia_tech_ing/' },
    ] as ReadonlyArray<{ label: 'Facebook' | 'Instagram'; href: string }>,
  },
  /**
   * Estado actual del formulario de contacto.
   * La API de contacto aún no tiene persistencia duradera confirmada en producción.
   */
  contactBackendConnected: false,
} as const;
