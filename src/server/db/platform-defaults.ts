import type { MediaAssetRecord } from '@/types/platform';

export const DEFAULT_MEDIA_ASSETS: MediaAssetRecord[] = [
  {
    id: 'media-brand-mark',
    title: 'Símbolo geométrico SinergIA Tech',
    type: 'image',
    url: '/images/brand/sinergia-icon.png',
    altText: 'Símbolo institucional de SinergIA Tech',
    brandUnit: 'SinergIA Tech',
    reviewStatus: 'aprobado',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'media-og-card',
    title: 'Tarjeta Open Graph SinergIA Tech',
    type: 'image',
    url: '/images/og/sinergia-og.svg',
    altText: 'SinergIA Tech — De la idea al sistema. Del sistema al crecimiento.',
    brandUnit: 'SinergIA Tech',
    reviewStatus: 'aprobado',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];
