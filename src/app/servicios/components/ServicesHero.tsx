import Link from 'next/link';
import { CheckCircle2, Cpu, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { DigitalBrainCircuitBg } from '@/components/home/flagship/DigitalBrainCircuitBg';
import { ServicesHeroVisual } from './ServicesHeroVisual';
import { siteConfig } from '@/lib/site-config';

const HIGHLIGHTS = [
  'Apps web a medida, desde landing de $50 hasta plataformas empresariales',
  'Automatizaciones e IA 24/7 conectadas a tus procesos reales',
  'Alcance, arquitectura y precio cerrado antes de comenzar',
];

export function ServicesHero() {
  return (
    <section
      aria-label="Servicios de SinergIA Tech"
      data-contact-zone="hero"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-22 pb-10 sm:pt-26 sm:pb-14"
    >
      <DigitalBrainCircuitBg className="opacity-70" />

      <Container className="relative max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="inline-flex w-fit items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              Servicios y capacidades
            </p>

            <h1 className="mt-3.5 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.95rem]">
              <span className="block">Construimos aplicaciones web</span>
              <span className="block bg-gradient-to-r from-[#0a65c7] via-[#19c1d2] to-[#75e8e4] bg-clip-text pb-[0.14em] -mb-[0.14em] text-transparent">
                y sistemas que sí venden.
              </span>
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Desde una primera presencia digital en Google hasta plataformas completas con paneles,
              pagos e inteligencia artificial integrada.
            </p>

            {/* Botones simétricos del mismo ancho (full-width en celular, 2 columnas iguales en sm+) */}
            <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:max-w-[460px] sm:grid-cols-2">
              <LiquidButton asChild variant="brand" size="default" className="w-full justify-center">
                <a
                  href={siteConfig.contactChannels.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Cotizar por WhatsApp
                </a>
              </LiquidButton>

              <Link
                href="/contacto#formulario-contacto"
                className="tactile-press inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-center text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
              >
                Cuéntanos tu proyecto
              </Link>
            </div>

            <ul className="mt-6 space-y-2">
              {HIGHLIGHTS.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13.5px]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna derecha más angosta (5/12) para que quepa TODO el alto de la tarjeta en pantalla */}
          <div className="relative lg:col-span-5">
            <ServicesHeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
