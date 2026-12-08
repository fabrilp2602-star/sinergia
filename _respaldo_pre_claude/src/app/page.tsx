import { Hero } from '@/components/home/Hero/Hero';
import { ValueProposition } from '@/components/home/ValueProposition';
import { CapabilitiesBento } from '@/components/home/CapabilitiesBento/CapabilitiesBento';
import { EcosystemMap } from '@/components/home/EcosystemMap/EcosystemMap';
import { EntryOffer } from '@/components/home/EntryOffer/EntryOffer';
import { Process } from '@/components/home/Process/Process';
import { HomeContactCta } from '@/components/home/HomeContactCta';
import { BrandBand } from '@/components/home/BrandBand';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Desarrollo web, software y automatización con IA en Ecuador',
  description:
    'SinergIA Tech conecta tecnología, estrategia e innovación para construir sitios, plataformas, automatizaciones e inteligencia artificial aplicada.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <EntryOffer />
      <BrandBand />
      <ValueProposition />
      <CapabilitiesBento />
      <EcosystemMap />
      <Process />
      <HomeContactCta />
    </>
  );
}
