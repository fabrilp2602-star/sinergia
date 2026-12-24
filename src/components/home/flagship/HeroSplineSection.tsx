'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Cpu, MessageCircle } from 'lucide-react';
import { Spotlight } from '@/components/ui/spotlight';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { DigitalBrainCircuitBg } from '@/components/home/flagship/DigitalBrainCircuitBg';
import { siteConfig } from '@/lib/site-config';

const WA_URL = siteConfig.contactChannels.whatsapp;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function HeroSplineSection() {
  return (
    <section
      data-hero-stage="true"
      className="relative overflow-x-clip border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] pt-20 pb-8 sm:pt-23 sm:pb-12 lg:pt-24 lg:pb-14"
    >
      <DigitalBrainCircuitBg className="opacity-75" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#0a65c7]/20 bg-gradient-to-br from-[#ffffff] via-[#f7fbff] to-[#eaf3fc] text-[#04122c] shadow-[0_24px_68px_-26px_rgba(1,26,70,0.34)] lg:min-h-[495px]">
          <DigitalBrainCircuitBg tone="light" className="opacity-95" />
          <Spotlight className="-top-36 left-0 md:-top-20 md:left-40" fill="#19c1d2" />

          <div className="relative z-10 grid items-center gap-5 lg:min-h-[495px] lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -30, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.48, ease: EASE_OUT }}
              className="flex flex-col justify-center px-6 py-8 sm:px-9 sm:py-10 lg:col-span-6 lg:py-11 lg:pl-12 lg:pr-4"
            >
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#0a65c7]/22 bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#0a65c7] uppercase shadow-2xs">
                <Cpu className="h-3 w-3 text-[#19c1d2]" aria-hidden="true" />
                Desarrollo Web &amp; Sistemas IA · Ecuador
              </div>

              <h1 className="mt-4 text-3xl font-bold leading-[1.04] tracking-[-0.04em] text-[#011a46] sm:text-4xl lg:text-[3.15rem]">
                Páginas web que venden y sistemas{' '}
                <span className="bg-gradient-to-r from-[#02317d] via-[#0a65c7] to-[#19c1d2] bg-clip-text text-transparent">
                  con IA 24/7.
                </span>
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#243b5a] sm:text-[15.5px]">
                Convierte búsquedas en Google en clientes directos a tu WhatsApp. Desarrollamos tu
                sitio desde{' '}
                <strong className="font-bold text-[#011a46] tabular-nums">$50 USD cerrado</strong> y
                automatizamos tu negocio en todo Ecuador.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <LiquidButton asChild variant="brand" size="default">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Cotizar por WhatsApp
                  </a>
                </LiquidButton>

                <Link
                  href="#capturas"
                  className="tactile-press inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#011a46]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#011a46] shadow-2xs hover:border-[#0a65c7]/45 hover:bg-[#f2f7fc]"
                >
                  Ver capturas en vivo
                  <ArrowRight className="h-4 w-4 text-[#0a65c7]" aria-hidden="true" />
                </Link>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 text-[11.5px] font-semibold text-[#2b4263]">
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0a65c7]" aria-hidden="true" />
                  Precio cerrado por escrito
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0a65c7]" aria-hidden="true" />
                  Directo a tu WhatsApp
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0a65c7]" aria-hidden="true" />
                  SEO Google &amp; Motores IA
                </li>
              </ul>
            </motion.div>

            {/* Slot vivo medido en cada frame por DesktopSplineBot para retorno 100% exacto */}
            <div
              data-bot-hero-slot="true"
              className="relative hidden h-[495px] w-full lg:col-span-6 lg:block"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-5 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.98)_0%,rgba(25,193,210,0.16)_48%,transparent_74%)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
