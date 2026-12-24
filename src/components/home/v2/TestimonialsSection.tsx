'use client';

import { ScrollReveal } from '@/components/home/flagship/ScrollReveal';

const TESTIMONIALS = [
  {
    quote:
      'Antes explicábamos cada tour por chat y perdíamos reservas. Con la web nueva, los viajeros llegan sabiendo qué quieren y reservan directo.',
    result: '+40% consultas calificadas',
    name: 'Equipo Vermilion Routes',
    role: 'Operadora de tours privados · Ecuador',
    direction: 'left' as const,
  },
  {
    quote:
      'Necesitábamos proyectar nivel industrial en España y Portugal. El sitio transmite autoridad técnica desde el primer segundo y nos genera diagnósticos.',
    result: 'Presencia B2B en 2 países',
    name: 'Dirección EnergyEngine',
    role: 'Servicio técnico industrial · España y Portugal',
    direction: 'up' as const,
  },
  {
    quote:
      'Pasamos de atender mensajes desordenados a tener cursos claros en móvil con inscripción directa a WhatsApp. Todo carga rapidísimo.',
    result: 'Inscripciones más rápidas',
    name: 'Coordinación Electroformación',
    role: 'Plataforma de formación técnica',
    direction: 'right' as const,
  },
] as const;

export function TestimonialsSection() {
  return (
    <section
      id="testimonios"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/55 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="down" className="max-w-xl">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
            Resultados reales
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[2rem]">
            Lo que dicen quienes ya operan con nosotros
          </h2>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <ScrollReveal key={item.name} direction={item.direction} delay={idx * 0.07}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--card-shadow)] card-lift">
                <div>
                  <p className="inline-block rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--accent)]">
                    {item.result}
                  </p>
                  <blockquote className="mt-3.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
                  <p className="text-sm font-bold text-[var(--text-primary)]">{item.name}</p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{item.role}</p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
