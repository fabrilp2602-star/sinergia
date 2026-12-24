'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type Direction = 'up' | 'down' | 'left' | 'right';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const OFFSETS: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 34 },
  down: { x: 0, y: -28 },
  left: { x: -42, y: 0 },
  right: { x: 42, y: 0 },
};

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className,
}: ScrollRevealProps) {
  const reduced = useReducedMotion();
  const offset = OFFSETS[direction];

  return (
    <motion.div
      initial={
        reduced
          ? { opacity: 1 }
          : { opacity: 0, x: offset.x, y: offset.y, scale: 0.96 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.14, margin: '0px 0px -30px 0px' }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
