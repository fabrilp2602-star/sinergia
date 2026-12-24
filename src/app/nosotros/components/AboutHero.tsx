import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Bot, Code2, Cpu, Layers3, Sparkles } from 'lucide-react';
import { brandContent } from '@/content/brand';
import { Container } from '@/components/ui/Container';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { DigitalBrainCircuitBg } from '@/components/home/flagship/DigitalBrainCircuitBg';

export function AboutHero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-24 pb-16 sm:pt-28 sm:pb-20">
      <DigitalBrainCircuitBg className="opacity-70" />

      <Container className="relative max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              Quiénes somos · SinergIA Tech
            </p>
            <h1 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.04] tracking-[-0.04em] text-[var(--text-primary)] sm:text-4xl lg:text-[3.2rem]">
              Tecnología con criterio.
              <span className="mt-1 block bg-gradient-to-r from-[#0a65c7] via-[#19c1d2] to-[#75e8e4] bg-clip-text pb-[0.14em] -mb-[0.14em] text-transparent">
                Diseño con intención.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {brandContent.positioning} No entregamos plantillas genéricas: construimos activos
              digitales rápidos, medibles y listos para escalar.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LiquidButton asChild variant="brand" size="default">
                <Link href="/proyectos">
                  Ver proyectos reales
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </LiquidButton>
              <Link
                href="/contacto#formulario-contacto"
                className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
              >
                Construir contigo
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 border-y border-[var(--border-subtle)] py-4">
              <Metric value="5+" label="plataformas en producción" />
              <Metric value="$50" label="entrada cerrada USD" />
              <Metric value="24/7" label="automatización con IA" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[410px]">
              <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 shadow-[var(--card-shadow-hover)]">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-2 pb-2.5">
                  <span className="font-mono text-[10px] font-semibold text-[var(--accent)] uppercase">
                    Dirección de Ingeniería
                  </span>
                  <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                </div>
                <div className="relative mt-2.5 aspect-[0.9] overflow-hidden rounded-2xl bg-[#041129]">
                  <Image
                    src="/images/about-pablo.png"
                    alt="Pablo García Flores, fundador de SinergIA Tech"
                    fill
                    priority
                    sizes="(min-width: 1024px) 390px, 90vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020a1c]/90 via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3 text-white">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#75e8e4] uppercase">
                        Fundador
                      </p>
                      <p className="mt-0.5 text-base font-bold">Pablo García Flores</p>
                    </div>
                    <span className="rounded-full border border-[#75e8e4]/35 bg-[#020a1c]/70 px-2.5 py-1 font-mono text-[10px] text-[#f4f9ff] backdrop-blur">
                      Diseño + IA
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2.5">
                  <Signal icon={Layers3} label="producto" />
                  <Signal icon={Bot} label="IA 24/7" />
                  <Signal icon={Sparkles} label="escala" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-r border-[var(--border-subtle)] px-3 first:pl-0 last:border-0">
      <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--text-primary)] tabular-nums">
        {value}
      </p>
      <p className="mt-0.5 text-[11px] leading-tight text-[var(--text-muted)]">{label}</p>
    </div>
  );
}

function Signal({ icon: Icon, label }: { icon: typeof Layers3; label: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1.5">
      <Icon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
      <span className="font-mono text-[10px] font-medium text-[var(--text-secondary)]">
        {label}
      </span>
    </div>
  );
}
