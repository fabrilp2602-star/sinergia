'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Bot, CheckCheck, Gauge, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ClipPathReveal, MetallicSweep } from '@/components/motion/KineticPrimitives';
import { Reveal } from '@/components/motion/Reveal';

const SLIDES = [
  { slug: 'vermilion', name: 'Vermilion', kind: 'Plataforma de reservas de tours', domain: 'vermilionroutes.com', src: '/images/projects/vermilion-desktop.webp' },
  { slug: 'energy-engine', name: 'EnergyEngine', kind: 'Sitio corporativo industrial', domain: 'energyengine.es', src: '/images/projects/energy-desktop.webp' },
  { slug: 'electroformacion', name: 'Electroformación', kind: 'Plataforma de formación técnica', domain: 'electroformacion.com', src: '/images/projects/electro-desktop.webp' },
  { slug: 'nexo-talento', name: 'Nexo Talento', kind: 'Sitio de selección de talento', domain: 'nexotalento.com', src: '/images/projects/nexo-desktop.webp' },
] as const;

/**
 * Vitrina de proyectos con ClipPathReveal (wipe horizontal) en la carga
 * y MetallicSweep en las tarjetas flotantes.
 */
export function HeroShowcase() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  return (
    <div className="relative mx-auto w-full max-w-[640px] [perspective:1200px] lg:mt-6">

      {/* Ventana trasera de profundidad */}
      <div
        aria-hidden="true"
        className="absolute -right-3 -top-5 hidden h-[88%] w-[86%] rotate-[3deg] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 shadow-xl backdrop-blur-sm sm:block"
      />

      {/* Vitrina principal — wipe horizontal al cargar */}
      <ClipPathReveal delayMs={300} className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl shadow-black/40">

        {/* Barra del navegador */}
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex min-w-0 flex-1 items-center justify-center">
            <span key={slide.domain} className="truncate rounded-md bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
              {slide.domain}
            </span>
          </div>
          <span className="w-10" aria-hidden="true" />
        </div>

        {/* Captura de proyecto */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-canvas)]">
          <div key={slide.src} className="absolute inset-0">
            <Image
              src={slide.src}
              alt={`Sitio de ${slide.name} desarrollado por SinergIA Tech`}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
          <Link
            href={`/proyectos/${slide.slug}`}
            className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-xl bg-black/55 px-3.5 py-2.5 text-white backdrop-blur-md transition-colors hover:bg-black/70"
          >
            <span className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-cyan-300">Proyecto real</span>
              <span className="block truncate text-sm font-semibold">
                {slide.name} · <span className="font-normal text-white/80">{slide.kind}</span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        {/* Indicadores de slide */}
        <div className="flex items-center justify-center gap-2 py-3" role="tablist" aria-label="Proyectos destacados">
          {SLIDES.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Ver ${item.name}`}
              onClick={() => setIndex(i)}
              className="group flex h-6 items-center"
            >
              <span
                className={cn(
                  'block h-1.5 rounded-full transition-all duration-300',
                  i === index ? 'w-8 bg-[var(--accent-tech)]' : 'w-3 bg-[var(--border-strong)] group-hover:bg-[var(--text-muted)]'
                )}
              />
            </button>
          ))}
        </div>
      </ClipPathReveal>

      {/* Tarjeta flotante izq — MetallicSweep + Reveal */}
      <Reveal variant="fade-up" delayMs={520} className="absolute left-2 top-[44%] z-10 hidden w-[15.5rem] md:block">
        <MetallicSweep className="rounded-2xl">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 p-3.5 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--text-primary)]">Soluciones para tu operación</p>
                <p className="truncate text-[11px] text-[var(--text-muted)]">Web · software · automatización</p>
              </div>
            </div>
            <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-[var(--accent-tech-soft)] px-3 py-2">
              <Bot className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-tech)]" aria-hidden="true" />
              <p className="text-[11px] leading-snug text-[var(--text-primary)]">Tecnología elegida según el reto de tu negocio.</p>
              <CheckCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
            </div>
          </div>
        </MetallicSweep>
      </Reveal>

      {/* Tarjeta flotante dcha — MetallicSweep + Reveal */}
      <Reveal variant="fade-up" delayMs={440} className="absolute right-2 top-16 z-10 hidden sm:block">
        <MetallicSweep className="rounded-2xl">
          <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-3.5 py-2.5 shadow-2xl shadow-black/40 backdrop-blur">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
              <Gauge className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[var(--text-primary)]">Rápido y listo para Google</p>
              <p className="text-[11px] text-[var(--text-muted)]">Móvil · SEO técnico · Accesible</p>
            </div>
          </div>
        </MetallicSweep>
      </Reveal>

    </div>
  );
}
