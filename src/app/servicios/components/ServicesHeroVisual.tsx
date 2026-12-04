'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Gauge, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const products = [
  { name: 'EnergyEngine', label: 'Sistema tecnológico', image: '/images/projects/energy-capture.png', href: '/proyectos/energy-engine', accent: '#34d399', summary: 'Monitoreo, estructura técnica y operación energética.' },
  { name: 'Nexo Talento', label: 'Producto digital', image: '/images/projects/nexo-capture.png', href: 'https://www.nexotalento.com', accent: '#22d3ee', summary: 'Experiencia digital para talento y oportunidades.' },
  { name: 'Electroformación', label: 'Plataforma formativa', image: '/images/projects/electro-local-capture.png', href: '/proyectos/electroformacion', accent: '#fbbf24', summary: 'Formación técnica con contenidos y simuladores.' },
  { name: 'Modulares GM', label: 'Sitio corporativo', image: '/images/projects/modulares-capture.png', href: 'https://www.modularesgm.com', accent: '#c49a5a', summary: 'Presencia corporativa para soluciones modulares.' },
];

export function ServicesHeroVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProduct = products[activeIndex];

  useEffect(() => {
    const duration = activeIndex === 0 ? 10000 : 6000;
    const timer = window.setTimeout(() => setActiveIndex((current) => (current + 1) % products.length), duration);
    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  const move = (direction: -1 | 1) => setActiveIndex((current) => (current + direction + products.length) % products.length);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 shadow-[var(--glass-shadow)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,var(--accent-tech-soft),transparent_42%),radial-gradient(circle_at_0%_100%,var(--accent-energy-soft),transparent_40%)]" />
      <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-tech)]">SinergIA / Studio</p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">Productos digitales reales</p>
          </div>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-ai)]"><Code2 className="h-4 w-4" aria-hidden="true" /></span>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="relative aspect-[1.7] overflow-hidden bg-[var(--bg-surface-muted)]">
            <Image key={activeProduct.image} src={activeProduct.image} alt={`Captura real de ${activeProduct.name}`} fill priority={activeIndex === 0} sizes="(min-width: 1024px) 420px, 90vw" className="object-cover object-top" />
            <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-sm"><span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: activeProduct.accent }} />Captura real</span>
          </div>
          <div className="p-3.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] text-[var(--text-muted)]">{activeProduct.label}</p>
                <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">{activeProduct.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{activeProduct.summary}</p>
              </div>
              <Link href={activeProduct.href} aria-label={`Explorar ${activeProduct.name}`} className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-tech)] hover:text-[var(--accent-tech)]"><ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5" aria-label={`Proyecto ${activeIndex + 1} de ${products.length}`}>
                {products.map((product, index) => <button key={product.name} type="button" onClick={() => setActiveIndex(index)} aria-label={`Mostrar ${product.name}`} aria-pressed={index === activeIndex} className={`h-1.5 rounded-full transition-all ${index === activeIndex ? 'w-7 bg-[var(--accent-tech)]' : 'w-1.5 bg-[var(--border-strong)]'}`} />)}
              </div>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => move(-1)} aria-label="Proyecto anterior" className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /></button>
                <button type="button" onClick={() => move(1)} aria-label="Siguiente proyecto" className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"><ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"><Gauge className="h-4 w-4 text-[var(--accent-energy)]" aria-hidden="true" /><p className="mt-2 text-xs font-semibold text-[var(--text-primary)]">Rendimiento</p><p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">Rápido, responsive y listo para crecer.</p></div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3"><Sparkles className="h-4 w-4 text-[var(--accent-ai)]" aria-hidden="true" /><p className="mt-2 text-xs font-semibold text-[var(--text-primary)]">IA aplicada</p><p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">Asistentes que responden y ayudan de verdad.</p></div>
        </div>
      </div>
    </div>
  );
}
