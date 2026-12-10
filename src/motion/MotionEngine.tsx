'use client';

/**
 * MotionEngine.tsx — Motor de movimiento unificado para sinergia-tech
 * Inspirado en carrocerías/src/motion/MotionEngine.tsx
 *
 * Provee via Context:
 * - subscribeFrame(cb): RAF loop synced con requestAnimationFrame
 * - pointerRef: cursor global sin re-renders
 * - scrollVelocityRef: velocidad de scroll en px/s
 * - reducedMotion: boolean del OS
 */

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from 'react';

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface PointerState {
  x: number;
  y: number;
  /** Velocidad aproximada en px/frame */
  speed: number;
  hasInteracted: boolean;
  lastActiveAt: number;
}

interface MotionEngineContext {
  /** Suscribe un callback al loop RAF. Retorna función de cleanup. */
  subscribeFrame: (cb: (dt: number) => void) => () => void;
  /** Ref del cursor — sin re-renders */
  pointerRef: React.RefObject<PointerState>;
  /** Velocidad de scroll en px/s (positivo = hacia abajo) */
  scrollVelocityRef: React.RefObject<number>;
  /** Booleano del OS prefers-reduced-motion */
  reducedMotion: boolean;
  /** true si viewport >= 768px */
  isDesktop: boolean;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const MotionEngineCtx = createContext<MotionEngineContext | null>(null);

export function useMotionEngine(): MotionEngineContext {
  const ctx = useContext(MotionEngineCtx);
  if (!ctx) throw new Error('useMotionEngine debe usarse dentro de <MotionEngineProvider>');
  return ctx;
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function MotionEngineProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Refs sin re-renders
  const pointerRef = useRef<PointerState>({
    x: 0, y: 0, speed: 0, hasInteracted: false, lastActiveAt: 0,
  });
  const scrollVelocityRef = useRef<number>(0);

  // RAF subscribers
  const subscribersRef = useRef<Set<(dt: number) => void>>(new Set());
  const rafIdRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);

  // ── Detección de prefers-reduced-motion y desktop ──────────────────────────
  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mql.matches);
    const onMql = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener('change', onMql);

    const deskMql = window.matchMedia('(min-width: 768px)');
    setIsDesktop(deskMql.matches);
    const onDesk = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    deskMql.addEventListener('change', onDesk);

    return () => {
      mql.removeEventListener('change', onMql);
      deskMql.removeEventListener('change', onDesk);
    };
  }, []);

  // ── Seguimiento de cursor ──────────────────────────────────────────────────
  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      const prev = pointerRef.current;
      let cx: number, cy: number;

      if (e instanceof TouchEvent) {
        const t = e.touches[0];
        if (!t) return;
        cx = t.clientX; cy = t.clientY;
      } else {
        cx = e.clientX; cy = e.clientY;
      }

      const speed = Math.hypot(cx - prev.x, cy - prev.y);
      pointerRef.current = {
        x: cx, y: cy, speed,
        hasInteracted: true,
        lastActiveAt: performance.now(),
      };
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
    };
  }, []);

  // ── Loop RAF ───────────────────────────────────────────────────────────────
  useEffect(() => {
    const tick = (timestamp: number) => {
      const dt = lastTimeRef.current > 0
        ? Math.min(0.1, (timestamp - lastTimeRef.current) / 1000)
        : 1 / 60;
      lastTimeRef.current = timestamp;

      // Velocidad de scroll
      const currentScrollY = window.scrollY;
      scrollVelocityRef.current = (currentScrollY - lastScrollYRef.current) / (dt || 0.016);
      lastScrollYRef.current = currentScrollY;

      subscribersRef.current.forEach((cb) => cb(dt));
      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafIdRef.current);
  }, []);

  // ── subscribeFrame ─────────────────────────────────────────────────────────
  const subscribeFrame = useCallback((cb: (dt: number) => void) => {
    subscribersRef.current.add(cb);
    return () => { subscribersRef.current.delete(cb); };
  }, []);

  return (
    <MotionEngineCtx.Provider value={{
      subscribeFrame,
      pointerRef,
      scrollVelocityRef,
      reducedMotion,
      isDesktop,
    }}>
      {children}
    </MotionEngineCtx.Provider>
  );
}
