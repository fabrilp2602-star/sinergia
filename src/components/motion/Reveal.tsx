'use client';

import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  yOffset?: number;
}

/**
 * Mantiene el punto de composición sin ocultar contenido antes de hidratar ni
 * desplazarlo durante la carga. El contenido permanece visible para usuarios,
 * motores de búsqueda y herramientas de medición desde el primer render.
 */
export function Reveal({ children, className }: RevealProps) {
  return (
    <div className={className}>{children}</div>
  );
}
