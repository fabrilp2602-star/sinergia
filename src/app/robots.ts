import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

/**
 * robots.ts — generado en /robots.txt por Next.js App Router.
 * Permite el rastreo de todos los motores de búsqueda relevantes,
 * incluidos los crawlers de modelos de lenguaje (GPTBot, ClaudeBot, etc.).
 */
export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.baseUrl;

  return {
    rules: [
      // Regla general: todos los bots pueden indexar excepto /admin y /api
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/', '/pagos'],
      },
      // Google — incluido Google Extended (Bard / Gemini data)
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
      // OpenAI / ChatGPT
      {
        userAgent: 'GPTBot',
        allow: '/',
      },
      // Anthropic / Claude
      {
        userAgent: 'ClaudeBot',
        allow: '/',
      },
      {
        userAgent: 'anthropic-ai',
        allow: '/',
      },
      // Perplexity
      {
        userAgent: 'PerplexityBot',
        allow: '/',
      },
      // Meta AI
      {
        userAgent: 'Meta-ExternalAgent',
        allow: '/',
      },
      // Bing / Microsoft Copilot
      {
        userAgent: 'bingbot',
        allow: '/',
      },
      // Cohere
      {
        userAgent: 'cohere-ai',
        allow: '/',
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
