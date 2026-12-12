'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { getFeaturedProjects } from '@/content/projects';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const projectImages: Record<string, string> = {
  'energy-engine': '/images/projects/energy-capture-optimized.webp',
  electroformacion: '/images/projects/electro-local-capture-optimized.webp',
  vermilion: '/images/projects/vermilion-live-desktop-optimized.webp',
  'nexo-talento': '/images/projects/nexo-capture-optimized.webp',
};

export function SmallCarousel({ embedded = false }: { embedded?: boolean }) {
  const projects = getFeaturedProjects().filter((project) => projectImages[project.slug]);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || projects.length < 2) return;
    const timer = window.setInterval(() => moveTo((active + 1) % projects.length), 5000);
    return () => window.clearInterval(timer);
  }, [active, paused, reducedMotion, projects.length]);

  function moveTo(index: number) {
    setActive(index);
    const slides = track.current?.querySelectorAll<HTMLElement>('[data-slide]');
    slides?.[index]?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'nearest', inline: 'start' });
  }

  if (projects.length === 0) return null;

  const content = (
    <>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Trabajo en contexto"
          title="Productos digitales en producción"
          description="Cada proyecto responde a un reto distinto, con su marca, alcance y recorrido propios."
        />
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => { setPaused(true); moveTo((active - 1 + projects.length) % projects.length); }} aria-label="Proyecto anterior" className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-tech)]"><ArrowLeft aria-hidden="true" className="h-4 w-4" /></button>
          <button type="button" onClick={() => { setPaused(true); moveTo((active + 1) % projects.length); }} aria-label="Proyecto siguiente" className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-tech)]"><ArrowRight aria-hidden="true" className="h-4 w-4" /></button>
          <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Reanudar carrusel automático' : 'Pausar carrusel automático'} aria-pressed={paused} className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-tech)]">
            {paused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div ref={track} role="region" aria-roledescription="carrusel" aria-label="Proyectos destacados" onPointerEnter={() => setPaused(true)} onFocusCapture={() => setPaused(true)} onTouchStart={() => setPaused(true)} onScroll={(event) => {
        const el = event.currentTarget;
        const slides = el.querySelectorAll<HTMLElement>('[data-slide]');
        if (!slides.length) return;
        const nearest = [...slides].reduce((best, slide, index) => Math.abs(slide.offsetLeft - el.scrollLeft) < Math.abs(slides[best].offsetLeft - el.scrollLeft) ? index : best, 0);
        setActive(nearest);
      }} className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:thin]">
        {projects.map((project, index) => (
          <article key={project.slug} data-slide className="w-[min(88vw,48rem)] shrink-0 snap-start overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <Link href={`/proyectos/${project.slug}`} className="group block focus-visible:outline-offset-[-3px]">
              <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-[var(--bg-surface-muted)] p-3 sm:p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={projectImages[project.slug]} alt={`Captura completa del sitio ${project.name}`} width="1440" height="900" loading={index === 0 ? 'eager' : 'lazy'} className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]" />
              </div>
              <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
                <div><p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-tech)]">{project.category}</p><h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text-primary)]">{project.name}</h3></div>
                <span className="text-sm font-medium text-[var(--accent-tech)]">Ver proyecto <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex gap-2" aria-label={`Proyecto ${active + 1} de ${projects.length}`}>
          {projects.map((project, index) => <button key={project.slug} type="button" aria-label={`Ver ${project.name}`} aria-current={active === index ? 'true' : undefined} onClick={() => { setPaused(true); moveTo(index); }} className={`h-2.5 rounded-full transition-[width,background-color] ${active === index ? 'w-8 bg-[var(--accent-tech)]' : 'w-2.5 bg-[var(--text-muted)]/50'}`} />)}
        </div>
        <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]" aria-live="polite">{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
      </div>
    </>
  );

  return embedded ? <div className="py-8">{content}</div> : <section id="proyectos" aria-label="Proyectos destacados" className="border-b border-[var(--border-subtle)] py-20 sm:py-24"><Container>{content}</Container></section>;
}
