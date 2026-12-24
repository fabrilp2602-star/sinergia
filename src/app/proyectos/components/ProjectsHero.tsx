import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, Cpu, ExternalLink, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { DigitalBrainCircuitBg } from '@/components/home/flagship/DigitalBrainCircuitBg';
import { siteConfig } from '@/lib/site-config';

export function ProjectsHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--border-subtle)] pt-24 pb-12 sm:pt-28 sm:pb-16">
      <DigitalBrainCircuitBg className="opacity-70" />
      <Container className="relative max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              Portafolio · SinergIA Tech
            </p>
            <h1 className="mt-4 text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl lg:text-[3rem]">
              Tecnología aplicada.
              <span className="block bg-gradient-to-r from-[#0a65c7] via-[#19c1d2] to-[#75e8e4] bg-clip-text text-transparent">
                Proyectos reales.
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Sitios y plataformas activas para turismo, energía, formación técnica y selección de
              talento. Revisa cada interfaz, su arquitectura y resultados.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#proyectos-listado"
                className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 text-sm font-semibold text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
              >
                Explorar proyectos
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <LiquidButton asChild variant="brand" size="default">
                <a
                  href={siteConfig.contactChannels.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Cotizar mi proyecto
                </a>
              </LiquidButton>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#030e24] p-2 shadow-[var(--card-shadow-hover)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#020a1c]">
                <Image
                  src="/images/projects/vermilion-live-desktop-optimized.webp"
                  alt="Página de inicio de Vermilion Routes, proyecto de turismo y reservas"
                  fill
                  priority
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-contain"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#020a1c]/95 via-[#020a1c]/55 to-transparent p-4">
                  <div className="text-white">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#75e8e4] uppercase">
                      Destacado · Turismo Internacional
                    </p>
                    <p className="mt-0.5 text-lg font-bold">Vermilion Routes</p>
                  </div>
                  <Link
                    href="/proyectos/vermilion"
                    aria-label="Ver proyecto Vermilion Routes"
                    className="tactile-press grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#75e8e4]/40 bg-[#0a65c7]/40 text-white backdrop-blur hover:bg-[#19c1d2] hover:text-[#01132b]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
