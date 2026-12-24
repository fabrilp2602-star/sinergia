'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Cpu, MessageCircle } from 'lucide-react';
import { SplineScene } from '@/components/ui/splite';
import { Spotlight } from '@/components/ui/spotlight';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { DigitalBrainCircuitBg } from '@/components/home/flagship/DigitalBrainCircuitBg';
import { siteConfig } from '@/lib/site-config';

const WA_URL = siteConfig.contactChannels.whatsapp;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function toggleAiAssistant() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('sinergia:toggle-chat'));
  }
}

export function HeroSplineSection() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [docked, setDocked] = useState(false);
  const slotRef = useRef<HTMLDivElement>(null);
  const floaterRef = useRef<HTMLDivElement>(null);
  const podRingRef = useRef<HTMLDivElement>(null);
  const heroHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  // EL MISMO BOT 3D REAL viaja desde el Hero y se queda como miniatura viva de cuerpo entero en la esquina inferior derecha
  useEffect(() => {
    if (!isDesktop) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let slotDocTop = 110;
    let slotLeft = 720;
    let slotW = 500;
    let slotH = 500;

    const measureSlot = () => {
      const slot = slotRef.current;
      if (!slot) return;
      const rect = slot.getBoundingClientRect();
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      slotDocTop = rect.top + scrollY;
      slotLeft = rect.left;
      slotW = Math.max(380, rect.width);
      slotH = Math.max(440, rect.height);
    };

    const updatePosition = () => {
      const floater = floaterRef.current;
      if (!floater) return;

      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const rawT = Math.max(0, Math.min(1, (scrollY - 30) / 310));
      const t = reduced ? (rawT > 0.5 ? 1 : 0) : 1 - Math.pow(1 - rawT, 3);

      // Tamaño final de la miniatura del Bot 3D completo en la esquina inferior derecha: 82x82px
      const targetSize = 82;
      const targetScale = targetSize / slotW;
      const dockX = window.innerWidth - targetSize - 18;
      const dockY = window.innerHeight - targetSize - 16;

      const heroNaturalY = slotDocTop - scrollY;
      const x = slotLeft + (dockX - slotLeft) * t;
      const y = heroNaturalY + (dockY - heroNaturalY) * t;
      const scale = 1 + (targetScale - 1) * t;

      floater.style.width = `${slotW}px`;
      floater.style.height = `${slotH}px`;
      floater.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;

      // Cápsula circular blanca luminosa detrás del mini-Bot para que contraste 100% sobre el azul oscuro
      if (podRingRef.current) {
        const ringAlpha = Math.max(0, Math.min(1, (t - 0.45) / 0.45));
        podRingRef.current.style.opacity = ringAlpha.toFixed(3);
      }
      if (heroHintRef.current) {
        const hintAlpha = Math.max(0, 1 - t * 2.5);
        heroHintRef.current.style.opacity = hintAlpha.toFixed(3);
      }

      setDocked(rawT > 0.85);
    };

    measureSlot();
    updatePosition();

    const onResize = () => {
      measureSlot();
      updatePosition();
    };

    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', onResize);
    };
  }, [isDesktop]);

  return (
    <>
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
                  Ingeniería Web &amp; Sistemas IA · Ecuador
                </div>

                <h1 className="mt-4 text-3xl font-bold leading-[1.04] tracking-[-0.04em] text-[#011a46] sm:text-4xl lg:text-[3.15rem]">
                  Webs que venden y sistemas{' '}
                  <span className="bg-gradient-to-r from-[#02317d] via-[#0a65c7] to-[#19c1d2] bg-clip-text text-transparent">
                    inteligentes.
                  </span>
                </h1>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#243b5a] sm:text-[15.5px]">
                  Convierte búsquedas en Google en clientes reales por WhatsApp. Empezamos desde{' '}
                  <strong className="font-bold text-[#011a46] tabular-nums">$50 USD cerrado</strong>{' '}
                  y conectamos tu operación con automatización e IA 24/7.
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
                    Precio cerrado
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0a65c7]" aria-hidden="true" />
                    Directo a WhatsApp
                  </li>
                  <li className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0a65c7]" aria-hidden="true" />
                    SEO &amp; GEO para IA
                  </li>
                </ul>
              </motion.div>

              {/* Slot geométrico de referencia para el Bot 3D en el Hero */}
              <div
                ref={slotRef}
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

      {/* EL BOT 3D VIVO EN PERSONA: empieza grande en el Hero y al bajar se reduce como miniatura 3D real en la esquina inferior derecha */}
      {isDesktop && (
        <div
          ref={floaterRef}
          onClick={toggleAiAssistant}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleAiAssistant();
            }
          }}
          aria-label="Asistente IA 3D interactivo — haz clic para abrir el chat"
          title={docked ? 'Hablar con SinergIA Bot' : 'Haz clic en el bot para hablar con nuestra IA'}
          className="group fixed top-0 left-0 z-50 hidden origin-top-left cursor-pointer outline-none will-change-transform lg:block"
        >
          {/* Círculo blanco luminoso con aro cyan cuando está acoplado en miniatura (para que el bot negro brille sobre azul oscuro) */}
          <div
            ref={podRingRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-full border-[10px] border-[#19c1d2] bg-gradient-to-b from-white via-[#f4fbff] to-[#dff5fb] opacity-0 shadow-[0_24px_80px_rgba(25,193,210,0.65)] transition-transform duration-200 group-hover:scale-105"
          />

          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="relative z-10 h-full w-full brightness-110 contrast-105"
          />

          {/* Etiqueta sutil cuando está grande en el Hero */}
          <div
            ref={heroHintRef}
            className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0a65c7]/25 bg-white/95 px-3.5 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-[#011a46] shadow-md backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#19c1d2]" />
              Clic en el bot para abrir Chat IA
            </span>
          </div>
        </div>
      )}

      {/* Insignia 1:1 nítida "IA" sobre el Bot 3D vivo cuando ya se redujo y estacionó abajo a la derecha */}
      {isDesktop && docked && (
        <span
          aria-hidden="true"
          className="pointer-events-none fixed right-4 bottom-[5.35rem] z-[52] hidden rounded-full bg-[#011a46] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#75e8e4] shadow-md ring-1 ring-[#19c1d2] lg:inline-block"
        >
          IA
        </span>
      )}
    </>
  );
}
