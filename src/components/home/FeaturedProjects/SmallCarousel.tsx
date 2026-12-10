'use client';
import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const items = [
  { name: 'Electroformación', image: '/images/projects/electro-local-capture-optimized.webp', interest: 'sitio-corporativo' },
  { name: 'Vermilion', image: '/images/projects/vermilion-live-desktop-optimized.webp', interest: 'sitio-corporativo' },
  { name: 'EnergyEngine', image: '/images/projects/energy-capture-optimized.webp', interest: 'software-medida' },
  { name: 'Nexo Talento', image: '/images/projects/nexo-capture-optimized.webp', interest: 'sitio-corporativo' },
];

interface SmallCarouselProps {
  embedded?: boolean;
}

export function SmallCarousel({ embedded = false }: SmallCarouselProps) {
  const track = useRef<HTMLDivElement>(null);
  const pause = useRef(0);
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update(); media.addEventListener('change', update);
    const el = track.current;
    const reset = () => { if (el?.firstElementChild) el.scrollLeft = items.length * (el.firstElementChild as HTMLElement).offsetWidth; };
    reset(); window.addEventListener('resize', reset);
    return () => { media.removeEventListener('change', update); window.removeEventListener('resize', reset); if (debounce.current) clearTimeout(debounce.current); };
  }, []);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => { const el = track.current; const width = (el?.firstElementChild as HTMLElement | null)?.offsetWidth; if (el && width && Date.now() >= pause.current) el.scrollTo({ left: el.scrollLeft + width, behavior: 'smooth' }); }, 3000);
    return () => clearInterval(id);
  }, [reduced]);
  function onScroll() {
    if (debounce.current) clearTimeout(debounce.current);
    debounce.current = setTimeout(() => {
      const el = track.current; if (!el || !el.clientWidth) return;
      const width = (el.firstElementChild as HTMLElement | null)?.offsetWidth; if (!width) return;
      const index = Math.round(el.scrollLeft / width);
      const current = ((index % items.length) + items.length) % items.length;
      setActive(current);
      if (index < items.length || index >= items.length * 2) el.scrollLeft = (items.length + current) * width;
    }, 120);
  }
  const content = <>
    {embedded ? (
      <div className="mb-6 px-4 md:px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-tech)]">Ejemplos reales</p>
        <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
          Sitios web y productos digitales de nuestro ecosistema.
        </p>
      </div>
    ) : (
      <SectionHeading eyebrow="Proyectos e iniciativas" title="Proyectos de nuestro ecosistema" description="Marcas independientes y proyectos que forman parte de nuestra experiencia." />
    )}
    <div className="mx-auto mt-4 w-full max-w-[340px] md:max-w-none" role="region" aria-roledescription="carrusel" aria-label="Proyectos del ecosistema">
      <div ref={track} onScroll={onScroll} onPointerDown={() => { pause.current = Date.now() + 5000; }} onTouchEnd={() => { pause.current = Date.now() + 5000; }} className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[0, 1, 2].map((copy) => items.map((item) => <div key={`${copy}-${item.name}`} className="w-full md:w-1/3 shrink-0 snap-start snap-always px-2" aria-hidden={copy !== 1}>
          <article className="group overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[border-color] duration-200 hover:border-[var(--border-strong)]">
            {/* Screenshot — object-cover object-top muestra la parte superior del sitio, que es la más representativa */}
            <div className="relative overflow-hidden" style={{ aspectRatio: '16/10' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={`Vista real del inicio de ${item.name}`}
                width={900}
                height={563}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
              {/* Gradiente sutil en la parte inferior para suavizar el recorte */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[var(--bg-surface)] to-transparent" />
            </div>
            <div className="flex items-center justify-between gap-3 p-4">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">{item.name}</h3>
              <a
                href={`/contacto?interes=${item.interest}`}
                tabIndex={copy === 1 ? 0 : -1}
                className="shrink-0 text-xs font-semibold text-[var(--accent-tech)] transition-colors hover:text-[var(--text-primary)]"
              >
                Consultar este proyecto ↗
              </a>
            </div>
          </article>
        </div>))}
      </div>
      <div className="mt-5 flex justify-center gap-2">
        {items.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-label={`Ver ${item.name}`}
            aria-current={active === index ? 'true' : undefined}
            onClick={() => {
              pause.current = Date.now() + 5000;
              const el = track.current;
              const width = (el?.firstElementChild as HTMLElement | null)?.offsetWidth;
              if (el && width) el.scrollTo({ left: (items.length + index) * width, behavior: reduced ? 'instant' : 'smooth' });
            }}
            className={`h-2 rounded-full transition-all duration-300 ${active === index ? 'w-6 bg-[var(--accent-tech)]' : 'w-2 bg-[var(--text-muted)]/50 hover:bg-[var(--text-muted)]'}`}
          />
        ))}
      </div>
    </div>
  </>;

  if (embedded) {
    return <div id="proyectos" className="mt-0 pt-4">{content}</div>;
  }

  return <section id="proyectos" className="border-b border-[var(--border-subtle)] py-20 sm:py-24"><Container>{content}</Container></section>;
}
