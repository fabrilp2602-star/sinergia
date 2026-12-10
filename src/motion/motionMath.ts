/**
 * motionMath.ts — Utilidades de movimiento frame-rate independientes
 * Portado de carrocerías/src/motion/motionMath.ts y adaptado para sinergia-tech
 */

/**
 * Suavizado exponencial frame-rate independiente.
 * Equivalente a lerp pero correcto a cualquier framerate.
 *
 * @param current  Valor actual
 * @param target   Valor objetivo
 * @param lambda   Velocidad de suavizado (8 = UI snappy, 4 = suave, 12 = muy rápido)
 * @param dt       Delta time en segundos
 */
export function damp(
  current: number,
  target: number,
  lambda: number,
  dt: number
): number {
  return target + (current - target) * Math.exp(-lambda * dt);
}

/** Clamp simple */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/** Mapea un rango [inMin, inMax] a [outMin, outMax] */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
}

/** Interpola linealmente */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
