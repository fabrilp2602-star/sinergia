'use client';

import { useState } from 'react';
import {
  ecosystemCategories,
  getPublicEcosystemEntries,
} from '@/content/ecosystem';
import type { EcosystemCategory } from '@/types/content';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EcosystemNode } from './EcosystemNode';
import { cn } from '@/lib/utils';

type FilterValue = 'Todas' | EcosystemCategory;

export function EcosystemMap() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('Todas');
  const publicEntries = getPublicEcosystemEntries();

  const filteredEntries =
    activeCategory === 'Todas'
      ? publicEntries
      : publicEntries.filter((entry) => entry.category === activeCategory);

  const filterOptions: FilterValue[] = ['Todas', ...ecosystemCategories];

  return (
    <section
      id="ecosistema"
      aria-labelledby="titulo-ecosistema"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Ecosistema SinergIA"
          title="Un ecosistema conectado, con marcas y sitios independientes"
          description="SinergIA articula distintas áreas bajo una visión común de claridad. SinergIA Tech concentra únicamente la operación tecnológica; las demás líneas y proyectos relacionados operan en sus propios espacios."
        />

        {/* Controles interactivos de categoria */}
        <div hidden>
        <div
          role="tablist"
          aria-label="Filtrar unidades del ecosistema por categoría"
          className="mt-8 flex flex-wrap items-center gap-1.5"
        >
          {filterOptions.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer',
                  active
                    ? 'border-[var(--accent-tech)] bg-[var(--accent-tech-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Diagrama de nodos del ecosistema */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredEntries.map((entry) => (
            <EcosystemNode key={entry.id} entry={entry} />
          ))}
        </div>
        </div>

        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-[var(--text-muted)]">
          Nota de independencia: SinergIA Tech no presta asesoría jurídica, intermediación de seguros, servicios financieros ni programas educativos regulados en nombre de otras entidades. Los dominios externos solo se enlazan cuando están confirmados.
        </p>
      </Container>
    </section>
  );
}
