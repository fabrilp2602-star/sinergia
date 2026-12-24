import type { Metadata } from 'next';
import { siteConfig } from './site-config';

interface PageMetadataInput {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path = '/',
  noIndex = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl =
    normalizedPath === '/' ? siteConfig.baseUrl : `${siteConfig.baseUrl}${normalizedPath}`;
  const ogAbsoluteUrl = `${siteConfig.baseUrl}${siteConfig.ogImage}`;
  const fullTitle = `${siteConfig.brandName} | ${title}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.brandName,
      locale: siteConfig.locale,
      type: 'website',
      images: [
        {
          url: ogAbsoluteUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.brandName} — ${title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogAbsoluteUrl],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}
