'use client';

/**
 * Reveal.tsx — Componente de reveal al entrar en viewport
 * Portado de carrocerías/src/components/KineticPrimitives.tsx → TextReveal
 * Adaptado para sinergia-tech (paleta tech azul/cyan en lugar de ámbar)
 *
 * Variantes:
 *   'fade-up'    — sube desde yOffset con fade (default, versión anterior era no-op)
 *   'masked-line'— text desliza desde 34% con fade
 *   'wipe'       — clip-path wipe horizontal (inset 100%→0%)
 *   'dissolve'   — blur(4px)+scale(0.98) → nítido (ideal para código/técnico)
 */

import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

export type RevealVariant = 'fade-up' | 'masked-line' | 'wipe' | 'dissolve';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay antes de la animación en ms */
  delayMs?: number;
  /** Desplazamiento Y inicial en px (solo fade-up y masked-line) */
  yOffset?: number;
  /** Variante de animación */
  variant?: RevealVariant;
  /** Threshold de intersección para disparar (0–1) */
  threshold?: number;
  /** Si true, anima solo la primera vez */
  once?: boolean;
}

// Variantes de animación por tipo
const variants: Record<RevealVariant, {
  hidden: Record<string, number | string>;
  visible: Record<string, number | string>;
}> = {
  'fade-up': {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  },
  'masked-line': {
    hidden: { opacity: 0, y: '34%' },
    visible: { opacity: 1, y: '0%' },
  },
  'wipe': {
    hidden: { clipPath: 'inset(0% 100% 0% 0%)' },
    visible: { clipPath: 'inset(0% 0% 0% 0%)' },
  },
  'dissolve': {
    hidden: { opacity: 0, filter: 'blur(4px)', scale: 0.988 },
    visible: { opacity: 1, filter: 'blur(0px)', scale: 1 },
  },
};

const transitions: Record<RevealVariant, object> = {
  'fade-up':     { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  'masked-line': { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  'wipe':        { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  'dissolve':    { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

export function Reveal({
  children,
  className,
  delayMs = 0,
  yOffset,
  variant = 'fade-up',
  threshold = 0.3,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });
  const reducedMotion = useReducedMotion();

  const v = variants[variant];
  // yOffset override para fade-up/masked-line
  const hidden = yOffset !== undefined && (variant === 'fade-up' || variant === 'masked-line')
    ? { ...v.hidden, y: yOffset }
    : v.hidden;

  return (
    <motion.div
      ref={ref}
      data-motion-reveal
      className={variant === 'wipe' ? `overflow-hidden${className ? ` ${className}` : ''}` : className}
      initial={hidden}
      animate={isInView || reducedMotion ? v.visible : hidden}
      transition={reducedMotion ? { duration: 0 } : { ...transitions[variant], delay: delayMs / 1000 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * RevealGroup — Revela hijos con stagger automático
 * Envuelve cada hijo directo en un <Reveal> con delay incremental
 */
interface RevealGroupProps {
  children: ReactNode[];
  className?: string;
  staggerMs?: number;
  variant?: RevealVariant;
  threshold?: number;
}

export function RevealGroup({
  children,
  className,
  staggerMs = 80,
  variant = 'fade-up',
  threshold = 0.2,
}: RevealGroupProps) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} variant={variant} delayMs={i * staggerMs} threshold={threshold}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}
