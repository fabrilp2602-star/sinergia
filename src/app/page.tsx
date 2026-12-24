import type { Metadata } from 'next';
import { SinergiaStudioHome } from '@/components/home/SinergiaStudioHome';
import { siteConfig } from '@/lib/site-config';

const HOME_TITLE = 'SinergIA Tech | Desarrollo Web desde $50 e IA en Ecuador';
const HOME_DESCRIPTION =
  'Desarrollo de páginas web en Ecuador desde $50 USD con precio cerrado, software a medida, CRM y bots de WhatsApp con IA 24/7. Cotiza hoy sin compromiso.';
const OG_ABSOLUTE = `${siteConfig.baseUrl}${siteConfig.ogImage}`;

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: siteConfig.baseUrl,
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: siteConfig.baseUrl,
    siteName: siteConfig.brandName,
    locale: siteConfig.locale,
    type: 'website',
    images: [
      {
        url: OG_ABSOLUTE,
        width: 1200,
        height: 630,
        alt: HOME_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [OG_ABSOLUTE],
  },
};

export default function HomePage() {
  return <SinergiaStudioHome />;
}
