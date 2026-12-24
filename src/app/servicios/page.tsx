import { ServicesHero } from './components/ServicesHero';
import { ServicesGrid } from './components/ServicesGrid';
import { ServiceFaq } from './components/ServiceFaq';
import { InteractivePricingSection } from '@/components/home/flagship/InteractivePricingSection';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Desarrollo Web, Software a Medida e IA',
  description:
    'Servicios de desarrollo web desde $50 USD, software empresarial a medida, CRM/ERP y automatización de WhatsApp con IA 24/7 para empresas en todo Ecuador.',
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
