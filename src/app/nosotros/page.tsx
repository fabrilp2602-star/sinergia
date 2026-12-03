import { AboutHero } from './components/AboutHero';
import { Principles } from './components/Principles';
import { ProcessTimeline } from './components/ProcessTimeline';
import { HomeContactCta } from '@/components/home/HomeContactCta';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Nosotros',
  description:
    'Visión, criterios de ingeniería y metodología de trabajo de SinergIA Tech dentro del ecosistema SinergIA.',
  path: '/nosotros',
});

export default function NosotrosPage() {
  return (
    <>
      <AboutHero />
      <Principles />
      <ProcessTimeline />
      <HomeContactCta />
    </>
  );
}
