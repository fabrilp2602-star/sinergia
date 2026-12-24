'use client';

import { Check, MessageCircle } from 'lucide-react';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { ScrollReveal } from '@/components/home/flagship/ScrollReveal';
import { siteConfig } from '@/lib/site-config';

const WA_URL = siteConfig.contactChannels.whatsapp;

const PLANS = [
  {
    name: 'Entrada',
    price: '$50',
    period: 'USD · pago único cerrado',
    description: 'Para salir de la invisibilidad y empezar a recibir clientes desde Google.',
    features: [
      'Landing page responsive de alta velocidad',
      'Botón directo a tu WhatsApp en 1 clic',
      'SEO técnico base listo para indexar',
      'Precio cerrado antes de empezar',
    ],
    cta: 'Empezar por $50',
    featured: false,
    direction: 'left' as const,
  },
  {
    name: 'Web + Automatización IA',
    price: 'Desde $250',
    period: 'USD · proyecto',
    description: 'Para negocios que quieren captar clientes y atender automáticamente 24/7.',
    features: [
      'Sitio multipágina con diseño de estudio',
      'Flujo automatizado hacia WhatsApp / CRM',
      'Formulario inteligente que filtra curiosos',
      'Analítica real de conversiones (GA4 / Meta)',
    ],
    cta: 'Cotizar plan recomendado',
    featured: true,
    direction: 'up' as const,
  },
  {
    name: 'Sistema a medida',
    price: 'A medida',
    period: 'según alcance definido',
    description: 'Para operaciones que necesitan paneles internos, ERP, CRM o IA propia.',
    features: [
      'Panel administrativo con roles y permisos',
      'Integración con APIs, pagos y bases de datos',
      'Bots e IA integrada con tus procesos',
      'Soporte técnico y evolución continua',
    ],
    cta: 'Agendar diagnóstico',
    featured: false,
    direction: 'right' as const,
  },
] as const;

export function InteractivePricingSection() {
  return (
    <section id="precios" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
      <ScrollReveal direction="down" className="max-w-xl">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
          Planes transparentes
        </p>
        <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[2rem]">
          Modalidades claras, sin letras pequeñas
        </h2>
      </ScrollReveal>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {PLANS.map((plan, idx) => (
          <ScrollReveal key={plan.name} direction={plan.direction} delay={idx * 0.07}>
            <article
              className={
                plan.featured
                  ? 'card-lift relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#19c1d2] bg-[var(--bg-surface)] p-6 shadow-[0_20px_50px_-24px_rgba(25,193,210,0.38)]'
                  : 'card-lift flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--card-shadow)]'
              }
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{plan.name}</h3>
                  {plan.featured && (
                    <span className="rounded-full bg-gradient-to-r from-[#0a65c7] to-[#19c1d2] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-white uppercase">
                      Recomendado
                    </span>
                  )}
                </div>

                <p className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] text-[var(--text-primary)] tabular-nums sm:text-[2.1rem]">
                  {plan.price}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {plan.period}
                </p>

                <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {plan.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5 text-[13.5px] text-[var(--text-secondary)]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <LiquidButton
                  asChild
                  variant={plan.featured ? 'brand' : 'outline'}
                  size="default"
                  className="w-full"
                >
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {plan.cta}
                  </a>
                </LiquidButton>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
