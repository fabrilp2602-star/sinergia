'use client';

import { Plus } from 'lucide-react';
import { ScrollReveal } from '@/components/home/flagship/ScrollReveal';

const FAQS = [
  {
    q: '¿Qué incluye exactamente la landing de $50 USD?',
    a: 'Incluye diseño responsive pensado primero para celular, estructura enfocada en conversión, SEO técnico base y botón directo a tu WhatsApp. Todo con precio cerrado antes de empezar.',
  },
  {
    q: '¿Cuánto tiempo tarda tener la página publicada?',
    a: 'Una landing page de entrada suele estar lista en pocos días hábiles desde que recibimos tu información básica. Proyectos a medida se entregan por etapas con fechas claras desde el inicio.',
  },
  {
    q: '¿Necesito saber de tecnología o servidores?',
    a: 'No. Nosotros nos encargamos de la parte técnica, optimización de velocidad y puesta en línea para que tú solo recibas mensajes de clientes en tu WhatsApp.',
  },
  {
    q: '¿Hay costos ocultos o mensualidades obligatorias?',
    a: 'No. El desarrollo tiene precio cerrado antes de comenzar. Solo si contratas automatización continua, mantenimiento o campañas mensuales existe un plan recurrente acordado por escrito.',
  },
  {
    q: '¿Cómo funciona el pago y qué pasa si luego quiero escalar?',
    a: 'Trabajamos con alcance definido y hitos claros. Tu web nace con arquitectura modular: puedes empezar con la landing de $50 y luego agregar CRM, pagos o bots de IA sin rehacer todo desde cero.',
  },
] as const;

export function FaqSection() {
  return (
    <section
      id="faq"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/55 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="down">
          <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
            Preguntas frecuentes
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            Respuestas claras antes de empezar
          </h2>
        </ScrollReveal>

        <div className="mt-10 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--card-shadow)]">
          {FAQS.map((item, idx) => (
            <ScrollReveal
              key={item.q}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={idx * 0.04}
            >
              <details className="faq-item group">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  <span>{item.q}</span>
                  <Plus
                    className="faq-plus h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-6 pb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.a}
                </p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
