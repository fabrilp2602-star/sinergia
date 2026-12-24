import { ArrowDown, Cpu, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { DigitalBrainCircuitBg } from '@/components/home/flagship/DigitalBrainCircuitBg';
import { siteConfig } from '@/lib/site-config';

export function ContactHero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-24 pb-8 sm:pt-28 sm:pb-10">
      <DigitalBrainCircuitBg className="opacity-65" />
      <Container className="relative max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.15em] text-[var(--accent)] uppercase">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              Contacto · SinergIA Tech
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]">
              Cuéntanos qué quieres vender o automatizar.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Describe tu idea, tu sitio o ese proceso que te quita tiempo. Te proponemos un
              siguiente paso concreto con precio cerrado antes de empezar.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <LiquidButton asChild variant="brand" size="default">
              <a
                href={siteConfig.contactChannels.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp directo
              </a>
            </LiquidButton>
            <a
              href="#formulario-contacto"
              className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
            >
              Ir al formulario
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
