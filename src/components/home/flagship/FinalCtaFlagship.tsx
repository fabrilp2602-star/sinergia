'use client';

import { MessageCircle } from 'lucide-react';
import { Spotlight } from '@/components/ui/spotlight';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { QuickLeadForm } from '@/components/home/QuickLead/QuickLeadForm';
import { DigitalBrainCircuitBg } from '@/components/home/flagship/DigitalBrainCircuitBg';
import { ScrollReveal } from '@/components/home/flagship/ScrollReveal';
import { siteConfig } from '@/lib/site-config';
import { ContactPresence } from '@/components/home/flagship/ContactPresence';

const WA_URL = siteConfig.contactChannels.whatsapp;

export function FinalCtaFlagship() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-[var(--card-shadow-hover)] sm:p-9 lg:p-10">
        <DigitalBrainCircuitBg className="opacity-70" />
        <Spotlight className="-top-32 left-1/3" fill="#19c1d2" />

        <div className="relative z-10 grid items-start gap-8 lg:grid-cols-12">
          <ScrollReveal direction="left" className="lg:col-span-6">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
              Diagnóstico inicial sin costo
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-[1.1] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[2.1rem]">
              Hagamos que tu web venda al nivel que merece tu marca.
            </h2>
            <p className="mt-3.5 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              Escríbenos por WhatsApp o deja tu número. Te respondemos con alcance claro y precio
              cerrado antes de empezar.
            </p>
            <div className="mt-6">
              <LiquidButton asChild variant="brand" size="lg">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Hablar por WhatsApp ahora
                </a>
              </LiquidButton>
            </div>
            <ContactPresence />
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.08} className="lg:col-span-6">
            <QuickLeadForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
