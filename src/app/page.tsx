import type { Metadata } from 'next';
import { SinergiaStudioHome } from '@/components/home/SinergiaStudioHome';
import { siteConfig } from '@/lib/site-config';

const HOME_TITLE = 'SinergIA Tech | Desarrollo Web desde $50 e IA en Ecuador';
const HOME_DESCRIPTION =
  'Diseño de páginas web desde $50 USD con precio cerrado, software a medida y automatización con IA en Ecuador. Cotiza directo por WhatsApp hoy mismo.';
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
