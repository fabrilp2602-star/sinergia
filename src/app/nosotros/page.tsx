import { AboutHero } from './components/AboutHero';
import { Principles } from './components/Principles';
import { ProcessTimeline } from './components/ProcessTimeline';
import { HomeContactCta } from '@/components/home/HomeContactCta';
import { createPageMetadata } from '@/lib/metadata';
import { EntryOffer } from '@/components/home/EntryOffer/EntryOffer';

export const metadata = createPageMetadata({
  title: 'Nosotros: estudio de software en Ecuador',
  description:
    'Conoce al equipo detrás de SinergIA Tech: diseño, ingeniería y automatización con IA para pymes en Ecuador. Cómo trabajamos y qué nos diferencia.',
  path: '/nosotros',
});

export default function NosotrosPage() {
  return (
    <>
      <AboutHero />
      <Principles />
      <ProcessTimeline />
      <EntryOffer />
      <HomeContactCta />
    </>
  );
}
