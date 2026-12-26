import { siteConfig } from '@/lib/site-config';

export function StructuredData() {
  const graph = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${siteConfig.baseUrl}/#organization`,
      name: siteConfig.brandName,
      alternateName: ['Sinergia Tech', 'SinergIA Tech Ecuador'],
      url: siteConfig.baseUrl,
      sameAs: siteConfig.contactChannels.social.map((channel) => channel.href),
      logo: `${siteConfig.baseUrl}/images/brand/sinergia-icon.png`,
      image: `${siteConfig.baseUrl}${siteConfig.ogImage}`,
      telephone: siteConfig.contactChannels.phone,
      priceRange: '$50 - $2500 USD',
      areaServed: [
        { '@type': 'Country', name: 'Ecuador' },
        { '@type': 'City', name: 'Quito' },
        { '@type': 'City', name: 'Guayaquil' },
        { '@type': 'City', name: 'Cuenca' },
        { '@type': 'Country', name: 'España' },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: siteConfig.contactChannels.phone,
        contactType: 'sales',
        areaServed: ['EC', 'ES', 'LATAM'],
        availableLanguage: ['es', 'en'],
      },
      knowsAbout: [
        'Desarrollo web en Ecuador',
        'Landing pages de alta conversión',
        'Software empresarial a medida',
        'Automatización de WhatsApp con IA',
        'CRM y ERP en la nube',
        'Posicionamiento SEO y GEO para motores de IA',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.baseUrl}/#website`,
      name: siteConfig.brandName,
      url: siteConfig.baseUrl,
      inLanguage: 'es-EC',
      publisher: { '@id': `${siteConfig.baseUrl}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${siteConfig.baseUrl}/#breadcrumbs`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: siteConfig.baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${siteConfig.baseUrl}/servicios` },
        { '@type': 'ListItem', position: 3, name: 'Proyectos', item: `${siteConfig.baseUrl}/proyectos` },
        { '@type': 'ListItem', position: 4, name: 'Nosotros', item: `${siteConfig.baseUrl}/nosotros` },
        { '@type': 'ListItem', position: 5, name: 'Contacto', item: `${siteConfig.baseUrl}/contacto` },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${siteConfig.baseUrl}/#services`,
      name: 'Desarrollo Web, Software a Medida y Automatización IA',
      provider: { '@id': `${siteConfig.baseUrl}/#organization` },
      areaServed: 'Ecuador',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Planes de Desarrollo Web e IA',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Plan Entrada — Landing Page Profesional',
            description:
              'Landing page responsive de alta velocidad con SEO técnico base y conexión directa a WhatsApp con precio cerrado.',
            price: '50',
            priceCurrency: 'USD',
            url: `${siteConfig.baseUrl}/#precios`,
          },
          {
            '@type': 'Offer',
            name: 'Plan Web + Automatización IA',
            description:
              'Sitio web completo multipágina con flujo automatizado hacia WhatsApp/CRM, filtro inteligente de clientes y analítica GA4/Meta.',
            price: '250',
            priceCurrency: 'USD',
            url: `${siteConfig.baseUrl}/#precios`,
          },
          {
            '@type': 'Offer',
            name: 'Sistema Empresarial a Medida (CRM / ERP / IA)',
            description:
              'Paneles administrativos privados, integraciones por API, pasarelas de pago y asistentes de IA conectados a procesos reales.',
            url: `${siteConfig.baseUrl}/servicios`,
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${siteConfig.baseUrl}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Qué incluye exactamente la landing de $50 USD?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Incluye diseño responsive pensado primero para celular, estructura enfocada en conversión, SEO técnico base y botón directo a tu WhatsApp con precio cerrado antes de empezar.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cuánto tiempo tarda tener la página publicada?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Una landing page de entrada suele estar lista en pocos días hábiles desde que recibimos tu información básica. Proyectos a medida se entregan por etapas con fechas claras desde el inicio.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Necesito saber de tecnología o servidores?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. SinergIA Tech se encarga de toda la configuración técnica, velocidad y publicación para que recibas clientes directo en tu WhatsApp.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Hay costos ocultos o mensualidades obligatorias?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. El desarrollo tiene precio cerrado antes de comenzar. Solo existen planes recurrentes opcionales si contratas automatización continua o campañas mensuales.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Puedo empezar por $50 USD y luego escalar con CRM o IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí. Construimos con arquitectura modular en Next.js para que puedas empezar con una landing page e integrar luego paneles administrativos, pagos o bots de IA sin rehacer todo.',
          },
        },
      ],
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
      }}
    />
  );
}
