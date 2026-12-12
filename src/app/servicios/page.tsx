import { ServicesHero } from './components/ServicesHero';
import { ServicesGrid } from './components/ServicesGrid';
import { ServiceFaq } from './components/ServiceFaq';
import { EntryOffer } from '@/components/home/EntryOffer/EntryOffer';
import { Process } from '@/components/home/Process/Process';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Desarrollo web, software y automatización',
  description:
    'Landing desde USD 50, sitios web, software a medida, automatización e IA aplicada para empresas en Ecuador. Conoce qué incluye cada servicio y cotiza gratis.',
  path: '/servicios',
});

export default function ServiciosPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <Process />
      <EntryOffer />
      <ServiceFaq />
    </>
  );
}
