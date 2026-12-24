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
