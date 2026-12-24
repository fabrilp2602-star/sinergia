import { ArrowDownRight, Cpu, Globe2, Layers, MessageCircle, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { DigitalBrainCircuitBg } from '@/components/home/flagship/DigitalBrainCircuitBg';
import { siteConfig } from '@/lib/site-config';

const TELEMETRY = [
  { icon: Layers, value: '5+', label: 'Plataformas en producción real' },
  { icon: Globe2, value: 'EC · ES', label: 'Operación en Ecuador y Europa' },
  { icon: ShieldCheck, value: '99.9%', label: 'Despliegue Edge en Cloudflare' },
];

export function ProjectsHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-[var(--border-subtle)] pt-24 pb-12 sm:pt-28 sm:pb-16">
      <DigitalBrainCircuitBg className="opacity-70" />
      <Container className="relative max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              Portafolio Verificable · SinergIA Tech
            </p>
            <h1 className="mt-4 text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl lg:text-[3rem]">
              Ingeniería web en vivo.
              <span className="block bg-gradient-to-r from-[#0a65c7] via-[#19c1d2] to-[#75e8e4] bg-clip-text pb-[0.14em] -mb-[0.14em] text-transparent">
                Resultados comprobables.
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Plataformas activas para turismo internacional, ingeniería industrial, educación
              técnica y reclutamiento ejecutivo. Cada proyecto está en producción y abierto para que
              lo pruebes hoy mismo.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#proyectos-listado"
                className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 text-sm font-semibold text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
              >
                Explorar casos
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <LiquidButton asChild variant="brand" size="default">
                <a
                  href={siteConfig.contactChannels.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Cotizar mi plataforma
                </a>
              </LiquidButton>
            </div>
          </div>

          {/* Matriz de telemetría de ingeniería (cero repetición de capturas del catálogo inferior) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-[var(--card-shadow-hover)]">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <span className="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                  Estándar de producción
                </span>
                <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                  Next.js + IA
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {TELEMETRY.map(({ icon: Icon, value, label }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
                        {label}
                      </span>
                    </div>
                    <span className="font-display text-lg font-bold text-[var(--text-primary)] tabular-nums">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
