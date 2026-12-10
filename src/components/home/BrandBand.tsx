'use client';

import { useRef, useEffect } from 'react';
import { useMotionEngine } from '@/motion/MotionEngine';

const brands = [
  { name: 'EnergyEngine', image: '/images/ecosystem/energyengine.webp', href: 'https://energyengine.es', style: 'energy' },
  { name: 'Electroformación', image: '/images/ecosystem/electroformacion.svg', href: 'https://www.electroformacion.com', style: 'electro' },
  { name: 'Nexo Talento', image: '/images/ecosystem/nexotalento.png', href: 'https://www.nexotalento.com', style: 'nexo' },
  { name: 'Modulares GM', image: '/images/ecosystem/modulares.png', href: 'https://www.modularesgm.com', style: 'modulares' },
  { name: 'Vermilion', image: '/images/ecosystem/vermilion.png', href: 'https://vermilionroutes.com', style: 'vermilion' },
];

/**
 * BrandBand con marquee kinético inline.
 * Usamos el MotionEngine directamente para no alterar la estructura
 * ul > li que espera el CSS existente (.brand-band-track, .brand-band-group).
 */
function BrandTrack() {
  const { scrollVelocityRef, reducedMotion } = useMotionEngine();
  const trackRef = useRef<HTMLDivElement>(null);
  const xRef = useRef(0);

  useEffect(() => {
    if (reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;

    // La mitad del scrollWidth es el ancho de un grupo (hay 2 copias en DOM)
    let frameId: number;
    const tick = () => {
      const halfWidth = track.scrollWidth / 2;
      const scrollBoost = Math.abs(scrollVelocityRef.current) * 0.012;
      const speed = (45 + scrollBoost) / 60;
      xRef.current -= speed;
      if (Math.abs(xRef.current) >= halfWidth) {
        xRef.current += halfWidth;
      }
      track.style.transform = `translateX(${xRef.current}px)`;
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [reducedMotion, scrollVelocityRef]);

  const BrandGroup = ({ ariaHidden }: { ariaHidden?: true }) => (
    <ul className="brand-band-group" aria-hidden={ariaHidden}>
      {brands.map((brand) => (
        <li key={brand.name} className="brand-band-item">
          <a
            className={`brand-lockup brand-lockup-${brand.style}`}
            href={brand.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={ariaHidden ? -1 : undefined}
            aria-label={`Visitar ${brand.style === 'electro' ? 'Electro Formación' : brand.name} (abre en una nueva pestaña)`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brand.image} alt="" loading="lazy" />
            {brand.style === 'nexo' ? <span><strong>NEXO</strong> <b>TALENTO</b><small>Contactamos talento con oportunidades</small></span> :
              brand.style === 'modulares' ? <span>MODULARES GM<small>Diseño · Construcción · Mobiliario</small></span> :
              brand.style === 'electro' ? <span>ELECTRO <b>FORMACIÓN</b></span> :
              brand.style === 'energy' ? <span>EnergyEngine</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={trackRef} className="brand-band-track" style={{ animationPlayState: 'paused' }}>
      <BrandGroup />
      <BrandGroup ariaHidden />
    </div>
  );
}

export function BrandBand() {
  return (
    <section className="brand-band" aria-labelledby="brand-band-title">
      <p id="brand-band-title" className="brand-band-label">Marcas y proyectos relacionados</p>
      <div className="brand-band-window">
        <BrandTrack />
      </div>
    </section>
  );
}
