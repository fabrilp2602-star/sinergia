'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
}

/**
 * Animacion de entrada fluida por scroll basada en motion/react (solo transform + opacity).
 * Respeta automaticamente prefers-reduced-motion mediante MotionProvider.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
  yOffset = 26,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0.6, y: yOffset, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.48,
        delay: delayMs / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
