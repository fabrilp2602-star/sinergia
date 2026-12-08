import { ServicesHero } from './components/ServicesHero';
import { ServicesGrid } from './components/ServicesGrid';
import { ServiceFaq } from './components/ServiceFaq';
import { EntryOffer } from '@/components/home/EntryOffer/EntryOffer';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Servicios',
  description:
    'Detalle de capacidades de SinergIA Tech: sitios web, software a medida, automatización de procesos, IA aplicada, diseño UX e integración de sistemas.',
  path: '/servicios',
});

export default function ServiciosPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <EntryOffer />
      <ServiceFaq />
    </>
  );
}
