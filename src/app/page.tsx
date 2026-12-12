import { Hero } from '@/components/home/Hero/Hero';
import { CapabilitiesBento } from '@/components/home/CapabilitiesBento/CapabilitiesBento';
import { Process } from '@/components/home/Process/Process';
import { HomeContactCta } from '@/components/home/HomeContactCta';
import { BrandBand } from '@/components/home/BrandBand';
import { FeaturedProjects } from '@/components/home/FeaturedProjects/FeaturedProjects';
import { EntryOffer } from '@/components/home/EntryOffer/EntryOffer';
import { AboutPreview } from '@/components/home/AboutPreview';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Desarrollo web y automatización con IA en Ecuador',
  description:
    'Diseño web, automatización de procesos y soluciones de inteligencia artificial para empresas en Ecuador. Cuéntanos qué quieres mejorar y definimos el alcance contigo.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandBand />
      <FeaturedProjects />
      <CapabilitiesBento />
      <Process />
      <EntryOffer />
      <AboutPreview />
      <HomeContactCta />
    </>
  );
}
