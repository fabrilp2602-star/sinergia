'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, MessageCircle } from 'lucide-react';
import { ScrollReveal } from '@/components/home/flagship/ScrollReveal';
import { siteConfig } from '@/lib/site-config';

const WA_URL = siteConfig.contactChannels.whatsapp;

const CAPTURES = [
  {
    name: 'Vermilion Routes',
    domain: 'vermilionroutes.com',
    tag: 'Turismo & Reservas',
    image: '/images/projects/vermilion-live-desktop-optimized.webp',
    detailHref: '/proyectos/vermilion',
    liveHref: 'https://vermilionroutes.com',
  },
  {
    name: 'EnergyEngine',
    domain: 'energyengine.es',
    tag: 'Ingeniería B2B · España',
    image: '/images/projects/energy-capture-optimized.webp',
    detailHref: '/proyectos/energy-engine',
    liveHref: 'https://energyengine.es',
  },
  {
    name: 'Electroformación',
    domain: 'electroformacion.com',
    tag: 'Academia Técnica',
    image: '/images/projects/electro-local-capture-optimized.webp',
    detailHref: '/proyectos/electroformacion',
    liveHref: 'https://electroformacion.com',
  },
  {
    name: 'Nexo Talento',
    domain: 'nexotalento.com',
    tag: 'Selección & RRHH',
    image: '/images/projects/nexo-capture-optimized.webp',
    detailHref: '/proyectos/nexo-talento',
    liveHref: 'https://www.nexotalento.com',
  },
  {
    name: 'Modulares GM',
    domain: 'modularesgm.com',
    tag: 'Diseño & Mobiliario',
    image: '/images/projects/modulares-desktop.webp',
    detailHref: '/proyectos',
    liveHref: 'https://www.modularesgm.com',
  },
] as const;

/**
 * Carrusel automático infinito (3 s por avance):
 * - En escritorio (md+): 3 tarjetas visibles al mismo tiempo (`md:w-1/3`), súper proporcionadas.
 * - En móvil (<md): 1 tarjeta centrada a la vez (`w-full`), sin desbordamiento horizontal.
 */
export function CapturesCarouselSection({ interval = 3000 }: { interval?: number }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedUntilRef = useRef(0);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const count = CAPTURES.length;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncReduced = () => setReducedMotion(media.matches);
    syncReduced();
    media.addEventListener('change', syncReduced);

    const repositionToMiddle = () => {
      const el = trackRef.current;
      const firstSlide = el?.firstElementChild as HTMLElement | null;
      if (!el || !firstSlide) return;
      const slideWidth = firstSlide.offsetWidth;
      if (slideWidth > 0) {
        el.scrollTo({ left: count * slideWidth, behavior: 'instant' as ScrollBehavior });
      }
    };

    repositionToMiddle();
    window.addEventListener('resize', repositionToMiddle);

    return () => {
      media.removeEventListener('change', syncReduced);
      window.removeEventListener('resize', repositionToMiddle);
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [count]);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      const el = trackRef.current;
      const firstSlide = el?.firstElementChild as HTMLElement | null;
      if (!el || !firstSlide) return;
      if (Date.now() < pausedUntilRef.current) return;
      const slideWidth = firstSlide.offsetWidth;
      if (!slideWidth) return;
      const currentIdx = Math.round(el.scrollLeft / slideWidth);
      el.scrollTo({ left: (currentIdx + 1) * slideWidth, behavior: 'smooth' });
    }, interval);

    return () => window.clearInterval(id);
  }, [interval, reducedMotion]);

  const pauseAuto = () => {
    pausedUntilRef.current = Date.now() + 6000;
  };

  const handleScroll = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const el = trackRef.current;
      const firstSlide = el?.firstElementChild as HTMLElement | null;
      if (!el || !firstSlide) return;
      const slideWidth = firstSlide.offsetWidth;
      if (!slideWidth) return;

      const rawIndex = Math.round(el.scrollLeft / slideWidth);
      const normalized = ((rawIndex % count) + count) % count;
      setActive(normalized);

      if (rawIndex < count || rawIndex >= count * 2) {
        el.scrollTo({
          left: (count + normalized) * slideWidth,
          behavior: 'instant' as ScrollBehavior,
        });
      }
    }, 140);
  };

  return (
    <section
      id="capturas"
      className="relative overflow-x-clip border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 py-14 sm:py-18"
    >
      <div id="proyectos" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <ScrollReveal direction="left" className="max-w-xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
              Vitrina en producción · Avance automático
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[2rem]">
              Capturas reales de sitios que ya están vendiendo
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <Link
              href="/proyectos"
              className="tactile-press inline-flex min-h-9.5 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
            >
              Ver portafolio completo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>

        {/* Carrusel de 3 tarjetas visibles en escritorio (md:w-1/3) y 1 tarjeta en móvil (w-full) */}
        <ScrollReveal direction="up" delay={0.06} className="mt-8 w-full">
          <div
            role="region"
            aria-roledescription="carrusel"
            aria-label="Capturas reales de clientes de SinergIA Tech"
          >
            <div
              ref={trackRef}
              onScroll={handleScroll}
              onPointerDown={pauseAuto}
              onTouchStart={pauseAuto}
              onTouchEnd={pauseAuto}
              className="-mx-2 flex snap-x snap-mandatory overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {[0, 1, 2].map((copy) =>
                CAPTURES.map((item) => {
                  const isMiddle = copy === 1;
                  return (
                    <div
                      key={`${copy}-${item.name}`}
                      aria-hidden={!isMiddle}
                      className="flex w-full shrink-0 snap-start snap-always justify-center px-2.5 md:w-1/3"
                    >
                      <article className="group flex w-full max-w-[350px] flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--card-shadow)] card-lift md:max-w-none">
                        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3.5 py-2">
                          <div className="flex items-center gap-1.5 truncate">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#0a65c7]" />
                            <span className="h-2 w-2 shrink-0 rounded-full bg-[#19c1d2]" />
                            <span className="ml-1 truncate font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                              {item.domain}
                            </span>
                          </div>
                          <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[9px] font-semibold text-[var(--accent)] uppercase">
                            {item.tag}
                          </span>
                        </div>

                        {/* Imagen completa sin recorte */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040e22]">
                          <Image
                            src={item.image}
                            alt={`Captura real de ${item.name}`}
                            fill
                            sizes="(max-width: 768px) 340px, 360px"
                            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-4">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-[15px] font-bold text-[var(--text-primary)]">
                              {item.name}
                            </h3>
                            <a
                              href={item.liveHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isMiddle ? 0 : -1}
                              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent)] hover:underline"
                            >
                              Abrir web
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>

                          <div className="mt-3 grid grid-cols-2 gap-2">
                            <Link
                              href={item.detailHref}
                              tabIndex={isMiddle ? 0 : -1}
                              className="tactile-press inline-flex min-h-8.5 items-center justify-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1.5 text-[11.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                            >
                              Ver caso
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                            <a
                              href={WA_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isMiddle ? 0 : -1}
                              className="tactile-press inline-flex min-h-8.5 items-center justify-center gap-1 rounded-lg bg-[var(--btn-whatsapp-bg)] px-2.5 py-1.5 text-[11.5px] font-semibold text-[var(--btn-whatsapp-fg)] hover:bg-[var(--btn-whatsapp-hover)]"
                            >
                              <MessageCircle className="h-3 w-3" aria-hidden="true" />
                              Quiero una así
                            </a>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })
              )}
            </div>

            {/* Puntos indicadores */}
            <div className="mt-5 flex items-center justify-center gap-2">
              {CAPTURES.map((item, idx) => {
                const isActive = active === idx;
                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={`Mostrar captura de ${item.name}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => {
                      pauseAuto();
                      const el = trackRef.current;
                      const firstSlide = el?.firstElementChild as HTMLElement | null;
                      const slideWidth = firstSlide?.offsetWidth ?? 0;
                      if (el && slideWidth) {
                        el.scrollTo({
                          left: (count + idx) * slideWidth,
                          behavior: reducedMotion ? ('instant' as ScrollBehavior) : 'smooth',
                        });
                      }
                    }}
                    className={
                      isActive
                        ? 'h-2 w-7 cursor-pointer rounded-full bg-[var(--accent)] transition-all duration-300'
                        : 'h-2 w-2 cursor-pointer rounded-full bg-[var(--text-muted)]/35 transition-all duration-300 hover:bg-[var(--text-muted)]/70'
                    }
                  />
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
