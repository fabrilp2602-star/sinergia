'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '@/content/faq';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

export function ServiceFaq() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section
      id="preguntas-frecuentes"
      aria-labelledby="titulo-faq"
      className="py-18 sm:py-22"
    >
      <Container size="narrow">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Respuestas claras sobre alcance, proceso y ecosistema"
        />

        <div className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-tech)] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        'h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200',
                        isOpen && 'rotate-180 text-[var(--accent-tech)]'
                      )}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-5 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
