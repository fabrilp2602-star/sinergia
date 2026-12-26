import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

/**
 * Politica CSP compatible con Next.js App Router y previsualizacion local/iframe.
 * En despliegue productivo sobre dominio propio (sinergia.ing), ajustar
 * frame-ancestors a 'none' o 'self' segun la arquitectura de hosting.
 */
// Dominios de medición (GA4/GTM, Meta Pixel, TikTok). Sin ellos la CSP bloquea los scripts
// y ninguna conversión publicitaria llega a las plataformas.
// Firebase Auth necesita apis.google.com para su iframe de autenticación (signInWithPopup,
// sendEmailVerification, etc.). Sin esto la CSP bloquea la inicialización del SDK.
const firebaseAuthScriptHosts = [
  'https://apis.google.com',
];
const analyticsScriptHosts = [
  'https://www.googletagmanager.com',
  'https://*.googletagmanager.com',
  'https://www.google-analytics.com',
  'https://connect.facebook.net',
  'https://analytics.tiktok.com',
];
const analyticsConnectHosts = [
  'https://*.google-analytics.com',
  'https://*.analytics.google.com',
  'https://*.googletagmanager.com',
  'https://www.google.com',
  'https://www.facebook.com',
  'https://connect.facebook.net',
  'https://analytics.tiktok.com',
];
const firebaseAuthConnectHosts = [
  'https://identitytoolkit.googleapis.com',
  'https://securetoken.googleapis.com',
];
const splineConnectHosts = [
  'https://prod.spline.design',
  'https://*.spline.design',
  'https://unpkg.com',
  'blob:',
  'data:',
];
const connectHosts = [...analyticsConnectHosts, ...firebaseAuthConnectHosts, ...splineConnectHosts];

const cspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' ${firebaseAuthScriptHosts.join(' ')} ${analyticsScriptHosts.join(' ')} https://unpkg.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' data: blob:",
  "font-src 'self' data:",
  "worker-src 'self' blob:",
  isProd
    ? `connect-src 'self' ${connectHosts.join(' ')}`
    : `connect-src 'self' ws: wss: ${connectHosts.join(' ')}`,
  // Firebase Auth usa un iframe en {projectId}.firebaseapp.com para gestionar tokens cross-origin
  "frame-src 'self' https://apis.google.com https://*.firebaseapp.com https://www.googletagmanager.com https://www.facebook.com https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  isProd
    ? "frame-ancestors 'self' https://aistudio.google.com https://*.googleusercontent.com https://*.run.app"
    : "frame-ancestors 'self' https://aistudio.google.com https://*.googleusercontent.com https://*.run.app http://localhost:3000",
].join('; ');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  allowedDevOrigins: [
    '*.run.app',
    'ais-dev-u3xusrttvzmahtqayfcnum-428515817819.us-east1.run.app',
    'ais-pre-u3xusrttvzmahtqayfcnum-428515817819.us-east1.run.app',
    'localhost',
    '127.0.0.1',
  ],
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspDirectives,
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
