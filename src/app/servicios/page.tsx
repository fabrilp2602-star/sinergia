import { ServicesHero } from './components/ServicesHero';
import { ServicesGrid } from './components/ServicesGrid';
import { ServiceFaq } from './components/ServiceFaq';
import { InteractivePricingSection } from '@/components/home/flagship/InteractivePricingSection';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Desarrollo Web, Software a Medida e IA',
  description:
    'Landing pages desde $50 USD, sitios corporativos, CRM/ERP a medida y bots de WhatsApp con IA 24/7 en Ecuador. Revisa alcances y cotiza sin costo.',
  path: '/servicios',
});

export default function ServiciosPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <InteractivePricingSection />
      <ServiceFaq />
    </>
  );
}
