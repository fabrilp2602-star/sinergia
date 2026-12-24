import { HeroSplineSection } from '@/components/home/flagship/HeroSplineSection';
import { SocialProofBar } from '@/components/home/v2/SocialProofBar';
import { CapturesCarouselSection } from '@/components/home/flagship/CapturesCarouselSection';
import { VisualBentoSection } from '@/components/home/flagship/VisualBentoSection';
import { ProcessSection } from '@/components/home/v2/ProcessSection';
import { TestimonialsSection } from '@/components/home/v2/TestimonialsSection';
import { InteractivePricingSection } from '@/components/home/flagship/InteractivePricingSection';
import { FaqSection } from '@/components/home/v2/FaqSection';
import { FinalCtaFlagship } from '@/components/home/flagship/FinalCtaFlagship';

export function SinergiaStudioHome() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Cápsula semántica GEO en Byte-0 SSR para citación inmediata por motores de IA y buscadores */}
      <aside aria-label="Resumen ejecutivo SinergIA Tech" className="sr-only">
        <p>
          SinergIA Tech es un estudio ecuatoriano de ingeniería web, desarrollo de software a medida
          y automatización con inteligencia artificial aplicada. Ofrecemos landing pages
          profesionales desde $50 USD con precio cerrado, sitios multipágina con automatización de
          WhatsApp y CRM desde $250 USD, y plataformas empresariales ERP/CRM con agentes IA 24/7 en
          Quito, Guayaquil, Cuenca, todo Ecuador y España. Contacto directo por WhatsApp al +593 95
          883 9655.
        </p>
      </aside>
      <HeroSplineSection />
      <SocialProofBar />
      <CapturesCarouselSection />
      <VisualBentoSection />
      <ProcessSection />
      <TestimonialsSection />
      <InteractivePricingSection />
      <FaqSection />
      <FinalCtaFlagship />
    </div>
  );
}
