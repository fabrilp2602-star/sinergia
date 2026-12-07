'use client';
import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const items = [
  { name: 'Electroformación', image: '/images/projects/electro-local-capture.png', mobileImage: '/images/projects/electro-mobile.png', interest: 'sitio-corporativo' },
  { name: 'Vermilion', image: '/images/projects/vermilion-live-desktop.png', mobileImage: '/images/projects/vermilion-live-mobile.png', interest: 'sitio-corporativo' },
  { name: 'EnergyEngine', image: '/images/projects/energy-capture.png', interest: 'software-medida' },
  { name: 'Nexo Talento', image: '/images/projects/nexo-capture.png', mobileImage: '/images/projects/nexo-mobile.jpg', interest: 'sitio-corporativo' },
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
      <div className="mb-6">
        <p className="font-mono text-xs font-medium text-[var(--accent-tech)]">Ejemplos reales</p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">Proyectos del ecosistema que muestran cómo se ve una presencia digital bien construida en escritorio y teléfono.</p>
      </div>
    ) : (
      <SectionHeading eyebrow="Proyectos e iniciativas" title="Proyectos de nuestro ecosistema" description="Marcas independientes y proyectos que forman parte de nuestra experiencia." />
    )}
    <div className="mx-auto mt-10 max-w-[340px] md:max-w-[1020px]" role="region" aria-roledescription="carrusel" aria-label="Proyectos del ecosistema">
      <div ref={track} onScroll={onScroll} onPointerDown={() => { pause.current = Date.now() + 5000; }} onTouchEnd={() => { pause.current = Date.now() + 5000; }} className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {[0, 1, 2].map((copy) => items.map((item) => <div key={`${copy}-${item.name}`} className="w-full md:w-1/3 shrink-0 snap-start snap-always px-1" aria-hidden={copy !== 1}>
          <article className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="flex h-44 items-center justify-center overflow-hidden bg-slate-900 sm:h-52">
              <picture className="h-full w-full">
                {item.mobileImage ? <source media="(max-width: 767px)" srcSet={item.mobileImage} /> : null}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={`Vista real del inicio de ${item.name}`} className="h-full w-full object-cover object-top" />
              </picture>
            </div>
            <div className="p-4"><h3 className="text-base font-semibold text-[var(--text-primary)]">{item.name}</h3><a href={`/contacto?interes=${item.interest}`} tabIndex={copy === 1 ? 0 : -1} className="mt-2 inline-block text-xs font-semibold text-[var(--accent-tech)]">Consultar este proyecto ↗</a></div>
          </article>
        </div>))}
      </div>
      <div className="mt-4 flex justify-center gap-2">{items.map((item, index) => <button key={item.name} type="button" aria-label={`Ver ${item.name}`} aria-current={active === index ? 'true' : undefined} onClick={() => { pause.current = Date.now() + 5000; const el = track.current; const width = (el?.firstElementChild as HTMLElement | null)?.offsetWidth; if (el && width) el.scrollTo({ left: (items.length + index) * width, behavior: reduced ? 'instant' : 'smooth' }); }} className={`h-2 rounded-full transition-all ${active === index ? 'w-6 bg-[var(--accent-tech)]' : 'w-2 bg-[var(--text-muted)]'}`} />)}</div>
    </div>
  </>;

  if (embedded) {
    return <div id="proyectos" className="mt-8 border-t border-[var(--border-subtle)] pt-8">{content}</div>;
  }

  return <section id="proyectos" className="border-b border-[var(--border-subtle)] py-20 sm:py-24"><Container>{content}</Container></section>;
}
