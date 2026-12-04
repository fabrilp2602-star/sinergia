import { Hero } from '@/components/home/Hero/Hero';
import { ValueProposition } from '@/components/home/ValueProposition';
import { CapabilitiesBento } from '@/components/home/CapabilitiesBento/CapabilitiesBento';
import { SmallCarousel } from '@/components/home/FeaturedProjects/SmallCarousel';
import { EcosystemMap } from '@/components/home/EcosystemMap/EcosystemMap';
import { EntryOffer } from '@/components/home/EntryOffer/EntryOffer';
import { Process } from '@/components/home/Process/Process';
import { HomeContactCta } from '@/components/home/HomeContactCta';
import { BrandBand } from '@/components/home/BrandBand';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Ingeniería, producto y automatización',
  description:
    'SinergIA Tech conecta tecnología, estrategia e innovación para construir sitios, plataformas, automatizaciones e inteligencia artificial aplicada.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandBand />
      <EntryOffer />
      <ValueProposition />
      <CapabilitiesBento />
      <SmallCarousel />
      <EcosystemMap />
      <Process />
      <HomeContactCta />
    </>
  );
}
