import { AboutHero } from './components/AboutHero';
import { Principles } from './components/Principles';
import { ProcessTimeline } from './components/ProcessTimeline';
import { FinalCtaFlagship } from '@/components/home/flagship/FinalCtaFlagship';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Estudio de Ingeniería Web e IA Ecuador',
  description:
    'Conoce a SinergIA Tech: estudio ecuatoriano de ingeniería web, diseño de producto y automatización con inteligencia artificial orientada a ventas.',
  path: '/nosotros',
});

export default function NosotrosPage() {
  return (
    <>
      <AboutHero />
      <Principles />
      <ProcessTimeline />
      <FinalCtaFlagship />
    </>
  );
}
