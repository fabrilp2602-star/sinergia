import type { Metadata, Viewport } from 'next';

import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { MotionEngineProvider } from '@/motion/MotionEngine';
import { AdminAuthProvider } from '@/components/admin/AdminAuthContext';
import { PageShell } from '@/components/layout/PageShell';
import { ConversionTracking } from '@/components/analytics/ConversionTracking';
import { GoogleTagManager } from '@/components/analytics/GoogleTagManager';
import { ConsentBanner } from '@/components/analytics/ConsentBanner';
import { StructuredData } from '@/components/seo/StructuredData';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.defaultDescription,
  icons: {
    icon: '/images/brand/sinergia-favicon.png',
  },
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    url: siteConfig.baseUrl,
    siteName: siteConfig.brandName,
    locale: siteConfig.locale,
    type: 'website',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'SinergIA Tech — De la idea al sistema. Del sistema al crecimiento.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: [siteConfig.ogImage],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fbff' },
    { media: '(prefers-color-scheme: dark)', color: '#020a1c' },
  ],
};

const themeInitScript = `
(function () {
  try {
    var stored = window.localStorage.getItem('sinergia-theme');
    var isDark = stored
      ? stored === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    var root = document.documentElement;
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    root.style.colorScheme = isDark ? 'dark' : 'light';
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <meta
          property="og:image"
          content={`${siteConfig.baseUrl}${siteConfig.ogImage}`}
        />
        <meta
          property="og:image:secure_url"
          content={`${siteConfig.baseUrl}${siteConfig.ogImage}`}
        />
        <meta
          name="twitter:image"
          content={`${siteConfig.baseUrl}${siteConfig.ogImage}`}
        />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context" />
        {/* Script de inicialización de tema: debe correr antes del primer paint
            para evitar FOUC. Se usa <script> nativo en lugar de next/script
            porque Next 15 no permite <Script> dentro de <head> en el layout. */}
        {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <StructuredData />
        <GoogleTagManager />
        <ThemeProvider>
          <MotionProvider>
            <MotionEngineProvider>
              <AdminAuthProvider>
                <PageShell>{children}</PageShell>
              </AdminAuthProvider>
            </MotionEngineProvider>
          </MotionProvider>
        </ThemeProvider>
        <ConversionTracking />
        <ConsentBanner metaPixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID} />
      </body>
    </html>
  );
}
