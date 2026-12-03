import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

/**
 * Politica CSP compatible con Next.js App Router y previsualizacion local/iframe.
 * En despliegue productivo sobre dominio propio (sinergia.ing), ajustar
 * frame-ancestors a 'none' o 'self' segun la arquitectura de hosting.
 */
const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  isProd ? "connect-src 'self'" : "connect-src 'self' ws: wss:",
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
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
