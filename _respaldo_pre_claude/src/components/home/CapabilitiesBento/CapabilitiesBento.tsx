import { ArrowRight } from 'lucide-react';
import { serviceCapabilities } from '@/content/services';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { CapabilityCard } from './CapabilityCard';

export function CapabilitiesBento() {
  return (
    <section
      id="capacidades"
      aria-labelledby="titulo-capacidades"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Capacidades"
              title="Ingeniería, diseño y automatización bajo una misma arquitectura"
              description="Cada capacidad responde a un problema operativo concreto y puede contratarse de forma progresiva."
            />
          </Reveal>
          <Reveal className="shrink-0">
            <LinkButton href="/servicios" variant="secondary">
              <span>Ver detalle de servicios</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {[...serviceCapabilities.slice(0, 4), serviceCapabilities[5], serviceCapabilities[4]].map((capability, idx) => (
            <Reveal
              key={capability.id}
              delayMs={idx * 45}
              className={
                capability.featuredSpan === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'
              }
            >
              <CapabilityCard capability={{ ...capability, index: String(idx + 1).padStart(2, '0') }} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
