'use client';

import { ScrollReveal } from '@/components/home/flagship/ScrollReveal';

const STEPS = [
  {
    number: '01',
    title: 'Nos escribes por WhatsApp',
    description:
      'En 10 minutos entendemos qué vendes, quién te compra y definimos un alcance claro con precio cerrado antes de empezar.',
    direction: 'left' as const,
  },
  {
    number: '02',
    title: 'Construimos y revisas en vivo',
    description:
      'Desarrollamos tu web o sistema en entorno privado. Ves avances reales desde tu celular y ajustamos los detalles clave.',
    direction: 'up' as const,
  },
  {
    number: '03',
    title: 'Publicamos y empiezas a captar',
    description:
      'Conectamos dominio, WhatsApp, SEO base y medición. Quedas listo para recibir clientes y escalar con IA cuando quieras.',
    direction: 'right' as const,
  },
] as const;

export function ProcessSection() {
  return (
    <section
      id="como-funciona"
      className="border-t border-[var(--border-subtle)] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="down" className="max-w-xl">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
            Cómo funciona
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[2rem]">
            Tres pasos simples, sin reuniones eternas
          </h2>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, idx) => (
            <ScrollReveal
              key={step.number}
              direction={step.direction}
              delay={idx * 0.07}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--card-shadow)] card-lift"
            >
              <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)] tabular-nums">
                Paso {step.number}
              </span>
              <h3 className="mt-3.5 text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                {step.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                {step.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
