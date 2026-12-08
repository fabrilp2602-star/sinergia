import { siteConfig } from '@/lib/site-config';

export function StructuredData() {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${siteConfig.baseUrl}/#organization`,
      name: siteConfig.brandName,
      url: siteConfig.baseUrl,
      logo: `${siteConfig.baseUrl}/images/brand/sinergia-icon.png`,
      telephone: siteConfig.contactChannels.phone,
      areaServed: 'EC',
      knowsAbout: ['Desarrollo web', 'Software a medida', 'Automatización', 'Inteligencia artificial aplicada'],
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${siteConfig.baseUrl}/#local-business`,
      name: siteConfig.brandName,
      url: siteConfig.baseUrl,
      telephone: siteConfig.contactChannels.phone,
      areaServed: 'Ecuador',
      parentOrganization: { '@id': `${siteConfig.baseUrl}/#organization` },
    },
    {
      '@type': 'Service',
      name: 'Presencia digital inicial',
      serviceType: 'Landing page y presencia digital',
      provider: { '@id': `${siteConfig.baseUrl}/#organization` },
      areaServed: 'Ecuador',
      offers: {
        '@type': 'Offer',
        price: '50',
        priceCurrency: 'USD',
        url: `${siteConfig.baseUrl}/#oferta-inicial`,
      },
    },
  ];

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}
