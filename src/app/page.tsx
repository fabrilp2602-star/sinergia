import { Hero } from '@/components/home/Hero/Hero';
import { CapabilitiesBento } from '@/components/home/CapabilitiesBento/CapabilitiesBento';
import { EntryOffer } from '@/components/home/EntryOffer/EntryOffer';
import { Process } from '@/components/home/Process/Process';
import { HomeContactCta } from '@/components/home/HomeContactCta';
import { BrandBand } from '@/components/home/BrandBand';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Desarrollo web y automatización con IA en Ecuador | SinergIA',
  description:
    'Landing profesional desde USD 50, sitios web, sistemas a medida y WhatsApp con IA para pymes en Ecuador. Cotiza gratis y recibe respuesta en 24 horas.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <EntryOffer />
      <BrandBand />
      <CapabilitiesBento />
      <Process />
      <HomeContactCta />
    </>
  );
}
