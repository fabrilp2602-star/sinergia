import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

const PRIVATE_PATHS = ['/admin', '/api/', '/pagos', '/login'];

const AI_AND_SEARCH_AGENTS = [
  'Googlebot',
  'Google-Extended',
  'Bingbot',
  'bingbot',
  'BraveBot',
  'Applebot',
  'Applebot-Extended',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'DeepSeekBot',
  'deepseek-ai',
  'xAI-Bot',
  'GrokBot',
  'MoonshotBot',
  'KimiBot',
  'Meta-ExternalAgent',
  'cohere-ai',
];

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.baseUrl;

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: PRIVATE_PATHS,
      },
      ...AI_AND_SEARCH_AGENTS.map((agent) => ({
        userAgent: agent,
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: PRIVATE_PATHS,
      })),
      {
        userAgent: ['HTTrack', 'Scrapy', 'Bytespider', 'CCBot'],
        disallow: '/',
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
