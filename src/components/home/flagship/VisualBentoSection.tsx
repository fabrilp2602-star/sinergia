'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { ScrollReveal } from '@/components/home/flagship/ScrollReveal';
import { DigitalBrainCircuitBg } from '@/components/home/flagship/DigitalBrainCircuitBg';
import { siteConfig } from '@/lib/site-config';

const WA_URL = siteConfig.contactChannels.whatsapp;

const BENTO_ITEMS = [
  {
    title: 'Sistemas y tableros a medida',
    subtitle: 'Control financiero, CRM, métricas en vivo y roles seguros en un solo panel.',
    image: '/images/brand/sinergia-hero-systems.png',
    alt: 'Visual completo de sistemas y tableros digitales de SinergIA Tech',
    serviceHref: '/servicios#software-a-medida',
    ctaLabel: 'Cotizar sistema',
    direction: 'left' as const,
  },
  {
    title: 'Núcleo de IA aplicada 24/7',
    subtitle: 'Bots inteligentes que responden, filtran curiosos y agendan clientes en WhatsApp.',
    image: '/images/brand/sinergia-ai-core.png',
    alt: 'Visual completo del núcleo de inteligencia artificial SinergIA Tech',
    serviceHref: '/servicios#ia-aplicada',
    ctaLabel: 'Integrar IA',
    direction: 'right' as const,
  },
  {
    title: 'Flujos automatizados sin fricción',
    subtitle: 'Conectamos formularios, WhatsApp, correos y pagos sin copiar datos a mano.',
    image: '/images/brand/sinergia-process-flow.png',
    alt: 'Visual completo de flujos automatizados de procesos digitales',
    serviceHref: '/servicios#automatizacion',
    ctaLabel: 'Automatizar proceso',
    direction: 'left' as const,
  },
  {
    title: 'Datos integrados en tiempo real',
    subtitle: 'Unificamos canales, campañas y ventas para tomar decisiones con números reales.',
    image: '/images/brand/sinergia-data-network.png',
    alt: 'Visual completo de red de integración de datos SinergIA Tech',
    serviceHref: '/servicios#analitica-integracion',
    ctaLabel: 'Unificar mis datos',
    direction: 'right' as const,
  },
] as const;

export function VisualBentoSection() {
  return (
    <section className="relative overflow-x-clip py-14 sm:py-18">
      <DigitalBrainCircuitBg className="opacity-55" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="down" className="max-w-xl">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
            Arquitectura &amp; Capacidades
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[2rem]">
            Tecnología real con diseño de estudio
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Cada módulo incluye diagnóstico, diseño a medida y conexión directa a tu operación.
          </p>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {BENTO_ITEMS.map((item, idx) => (
            <ScrollReveal key={item.title} direction={item.direction} delay={idx * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--card-shadow)] card-lift">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#020d26] p-2">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 520px"
                    className="object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-3.5">
                    <a
                      href={WA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-press inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--btn-whatsapp-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--btn-whatsapp-fg)] hover:bg-[var(--btn-whatsapp-hover)]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.ctaLabel}
                    </a>
                    <Link
                      href={item.serviceHref}
                      className="tactile-press inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                    >
                      Ver alcance técnico
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
