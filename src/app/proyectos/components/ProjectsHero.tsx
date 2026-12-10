import { Container } from '@/components/ui/Container';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, ExternalLink } from 'lucide-react';

export function ProjectsHero() {
  return (
    <section className="blueprint-grid relative isolate overflow-hidden border-b border-[var(--border-subtle)] pt-24 pb-10 sm:pt-28 sm:pb-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="project-orbit absolute right-[8%] top-1/2 aspect-square w-[min(40vw,34rem)] -translate-y-1/2 rounded-full border border-[var(--accent-tech)]/20" />
        <div className="project-orbit project-orbit-delay absolute right-[15%] top-1/2 aspect-square w-[min(28vw,24rem)] -translate-y-1/2 rounded-full border border-emerald-400/20" />
        <div className="absolute right-[27%] top-[26%] h-2.5 w-2.5 rounded-full bg-[var(--accent-tech)] shadow-[0_0_28px_var(--accent-tech)] motion-safe:animate-pulse" />
        <div className="absolute right-[11%] bottom-[22%] h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_24px_#34d399] motion-safe:animate-pulse" />
      </div>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="relative z-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-tech)]">Portafolio · SinergIA Tech</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">Tecnología aplicada.<br /><span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">Proyectos reales.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">Sitios y plataformas para turismo, energía, formación y talento. Mira qué hace cada producto y cómo está construido.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#proyectos-listado" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-5 text-sm font-semibold text-[var(--btn-primary-fg)]">Explorar proyectos <ArrowDownRight className="h-4 w-4" /></a>
              <Link href="/contacto#formulario-contacto" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[var(--border-strong)] px-5 text-sm font-semibold text-[var(--text-primary)]">Hablemos de tu idea <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="project-showcase relative mx-auto w-full max-w-2xl lg:mr-0">
            <div className="relative z-10 rounded-2xl border border-white/20 bg-[#101b29] p-2 shadow-[0_28px_80px_-30px_rgba(3,15,28,.72)] sm:rounded-3xl sm:p-3">
              <div className="relative aspect-[1.5] overflow-hidden rounded-xl sm:rounded-2xl">
                <Image src="/images/projects/vermilion-desktop.webp" alt="Página de inicio de Vermilion Routes, proyecto de turismo y reservas" fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-top transition-transform duration-700 hover:scale-[1.025]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-5">
                  <div className="text-white"><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-200">Proyecto destacado · Turismo</p><p className="mt-1 text-lg font-semibold sm:text-2xl">Vermilion Routes</p></div>
                  <Link href="/proyectos/vermilion" aria-label="Ver proyecto Vermilion Routes" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20"><ExternalLink className="h-4 w-4" aria-hidden="true" /></Link>
                </div>
              </div>
            </div>
            <div className="project-showcase-float portfolio-float absolute left-[-1%] top-[22%] z-20 hidden w-[37%] overflow-hidden rounded-xl border border-white/25 bg-[#101b29] p-1.5 shadow-xl sm:left-[-4%] sm:block sm:rounded-2xl sm:p-2">
              <div className="relative aspect-[1.5] overflow-hidden rounded-lg"><Image src="/images/projects/energy-desktop.webp" alt="Vista del sitio de EnergyEngine" fill sizes="(min-width: 1024px) 20vw, 37vw" className="object-cover object-top" /></div>
              <p className="px-1 pb-0.5 pt-2 font-mono text-[9px] uppercase tracking-wide text-white/80 sm:text-[10px]">EnergyEngine · Energía</p>
            </div>
            <div className="project-showcase-float portfolio-float portfolio-float-delay absolute -right-1 -top-4 z-20 hidden w-[34%] overflow-hidden rounded-xl border border-white/25 bg-[#101b29] p-1.5 shadow-xl sm:-right-5 sm:-top-6 sm:block sm:rounded-2xl sm:p-2">
              <div className="relative aspect-[1.5] overflow-hidden rounded-lg"><Image src="/images/projects/electro-desktop.webp" alt="Vista del sitio de Electroformación" fill sizes="(min-width: 1024px) 18vw, 34vw" className="object-cover object-top" /></div>
              <p className="px-1 pb-0.5 pt-2 font-mono text-[9px] uppercase tracking-wide text-white/80 sm:text-[10px]">Electroformación · Cursos</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
