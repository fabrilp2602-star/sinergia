'use client';

/**
 * KineticPrimitives.tsx — Biblioteca de animaciones kinéticas para sinergia-tech
 * Portado de carrocerías/src/components/KineticPrimitives.tsx
 * Adaptado: acento tech azul (#0284c7) en lugar de ámbar (#E9B524)
 *
 * Primitivos exportados:
 *   CharacterRoll      — hover roll tipográfico (duplicado que entra desde abajo)
 *   MetallicSweep      — barrido de luz holográfica sobre cualquier elemento
 *   VelocityMarquee    — marquee infinito reactivo al scroll
 *   OppositeEntrance   — items pares/impares entran desde lados opuestos
 *   MagneticButton     — botón magnético que sigue el cursor
 *   ClipPathReveal     — wipe horizontal de imagen/elemento
 */

import {
  useRef,
  useEffect,
  type ReactNode,
  type CSSProperties,
} from 'react';
import { motion } from 'motion/react';
import { damp } from '@/motion/motionMath';
import { useMotionEngine } from '@/motion/MotionEngine';

// ─── 1. CharacterRoll ──────────────────────────────────────────────────────────
/**
 * Texto con efecto de rodillo tipográfico al hover.
 * El texto original sube, uno nuevo en color accent entra desde abajo.
 * No requiere JS en runtime — funciona con CSS group-hover.
 */
interface CharacterRollProps {
  children: string;
  className?: string;
  /** Color del texto hover (default: var(--accent-tech)) */
  accentColor?: string;
  as?: 'span' | 'div' | 'p';
}

export function CharacterRoll({
  children,
  className = '',
  accentColor = 'var(--accent-tech)',
  as: Tag = 'span',
}: CharacterRollProps) {
  return (
    <Tag
      className={`group relative inline-flex overflow-hidden ${className}`}
      aria-label={children}
    >
      {/* Texto original — sube al hover */}
      <span
        className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full"
        aria-hidden="true"
      >
        {children}
      </span>
      {/* Texto duplicado — entra desde abajo */}
      <span
        className="absolute inset-0 inline-block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
        style={{ color: accentColor }}
        aria-hidden="true"
      >
        {children}
      </span>
    </Tag>
  );
}

// ─── 2. MetallicSweep ─────────────────────────────────────────────────────────
/**
 * Barrido de luz holográfica diagonal (35°) al hacer hover.
 * Envuelve cualquier elemento con `className="group"` en el padre.
 * Adaptado de carrocerías: blanco metálico → azul/cyan para sinergia-tech.
 */
interface MetallicSweepProps {
  children: ReactNode;
  className?: string;
}

export function MetallicSweep({ children, className = '' }: MetallicSweepProps) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      {children}
      {/* Overlay de barrido — se oculta con overflow-hidden del padre */}
      {/* Overlay de barrido
          - group-hover:delay-100 → pequeña pausa antes de que inicie el barrido al entrar
            con el cursor. Evita el flash-glitch en hovers accidentales.
          - En salida (mouse-leave) aplica solo la base: duration-700 ease-out desde [420%]
            hasta -translate-x-full — largo recorrido que crea el efecto "luz que se aleja". */}
      <span
        className="pointer-events-none absolute inset-0 -translate-x-full rotate-[35deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%] group-hover:delay-100 group-hover:ease-in-out"
        aria-hidden="true"
      />
    </div>
  );
}

// ─── 3. VelocityMarquee ───────────────────────────────────────────────────────
/**
 * Marquee infinito que acelera con la velocidad de scroll.
 * scrollVelocityRef de MotionEngine modula la velocidad en cada RAF.
 */
interface VelocityMarqueeProps {
  children: ReactNode;
  /** Velocidad base en px/s */
  baseSpeed?: number;
  /** Pausa al hacer hover */
  pauseOnHover?: boolean;
  className?: string;
  itemClassName?: string;
  /** Número de repeticiones del contenido */
  repeat?: number;
}

export function VelocityMarquee({
  children,
  baseSpeed = 60,
  pauseOnHover = true,
  className = '',
  itemClassName = '',
  repeat = 4,
}: VelocityMarqueeProps) {
  const { scrollVelocityRef, reducedMotion } = useMotionEngine();
  const trackRef = useRef<HTMLDivElement>(null);
  const xRef = useRef(0);
  const isPausedRef = useRef(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;

    const totalWidth = track.scrollWidth / repeat;

    const tick = () => {
      if (!isPausedRef.current) {
        const scrollBoost = Math.abs(scrollVelocityRef.current) * 0.015;
        const speed = (baseSpeed + scrollBoost) / 60;
        xRef.current -= speed;
        if (Math.abs(xRef.current) >= totalWidth) {
          xRef.current += totalWidth;
        }
        track.style.transform = `translateX(${xRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [baseSpeed, reducedMotion, repeat, scrollVelocityRef]);

  if (reducedMotion) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <div className={itemClassName}>{children}</div>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden ${className}`}
      onMouseEnter={pauseOnHover ? () => { isPausedRef.current = true; } : undefined}
      onMouseLeave={pauseOnHover ? () => { isPausedRef.current = false; } : undefined}
    >
      <div ref={trackRef} className="flex whitespace-nowrap will-change-transform">
        {Array.from({ length: repeat }).map((_, i) => (
          <div key={i} className={`flex flex-shrink-0 ${itemClassName}`}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 4. OppositeEntrance ──────────────────────────────────────────────────────
/**
 * Los items pares entran desde la izquierda, los impares desde la derecha.
 * Ideal para listas de servicios, features, proceso.
 */
interface OppositeEntranceProps {
  children: ReactNode[];
  className?: string;
  staggerMs?: number;
}

export function OppositeEntrance({
  children,
  className = '',
  staggerMs = 80,
}: OppositeEntranceProps) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: i % 2 === 0 ? -28 : 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.5,
            delay: (i * staggerMs) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

// ─── 5. MagneticButton ────────────────────────────────────────────────────────
/**
 * Botón magnético: se desplaza ±12px H / ±9px V siguiendo el cursor.
 * Usa subscribeFrame de MotionEngine para suavizado frame-rate independiente.
 */
interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  magnetStrength?: number;
  magnetRadius?: number;
  as?: 'button' | 'a' | 'div';
  href?: string;
}

export function MagneticButton({
  children,
  className = '',
  style,
  onClick,
  magnetStrength = 0.35,
  magnetRadius = 80,
  as: Tag = 'button',
  href,
}: MagneticButtonProps) {
  const { subscribeFrame, pointerRef, reducedMotion } = useMotionEngine();
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement | HTMLDivElement | null>(null);
  const offsetXRef = useRef(0);
  const offsetYRef = useRef(0);

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    return subscribeFrame((dt) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const ptr = pointerRef.current;
      const dx = ptr.x - cx;
      const dy = ptr.y - cy;
      const dist = Math.hypot(dx, dy);

      const targetX = dist < magnetRadius ? dx * magnetStrength : 0;
      const targetY = dist < magnetRadius ? dy * magnetStrength : 0;

      offsetXRef.current = damp(offsetXRef.current, targetX, 10, dt);
      offsetYRef.current = damp(offsetYRef.current, targetY, 10, dt);

      el.style.transform = `translate(${offsetXRef.current.toFixed(2)}px, ${offsetYRef.current.toFixed(2)}px)`;
    });
  }, [reducedMotion, subscribeFrame, pointerRef, magnetStrength, magnetRadius]);

  const commonProps = {
    className,
    style,
    onClick,
  };

  if (Tag === 'a' && href) {
    return (
      <a ref={ref as React.RefObject<HTMLAnchorElement>} href={href} {...commonProps}>
        {children}
      </a>
    );
  }
  if (Tag === 'div') {
    return (
      <div ref={ref as React.RefObject<HTMLDivElement>} {...commonProps}>
        {children}
      </div>
    );
  }
  return (
    <button ref={ref as React.RefObject<HTMLButtonElement>} type="button" {...commonProps}>
      {children}
    </button>
  );
}

// ─── 6. ClipPathReveal ────────────────────────────────────────────────────────
/**
 * Revela un elemento con un wipe horizontal al entrar en viewport.
 * inset(0% 100% 0% 0%) → inset(0% 0% 0% 0%) en 650ms.
 * Ideal para imágenes de proyectos, logos, bloques de color.
 */
interface ClipPathRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function ClipPathReveal({
  children,
  className = '',
  delayMs = 0,
}: ClipPathRevealProps) {
  // CSS puro: .clip-reveal define el @keyframes clip-reveal en globals.css.
  // animation-delay aplica el retardo sin JS extra.
  // No hay IntersectionObserver ni Framer Motion — se ejecuta en cuanto el
  // browser pinta el elemento, sin importar si está above-the-fold o no.
  return (
    <div
      className={`clip-reveal ${className}`}
      style={delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
