'use client';

import { Component, Suspense, lazy, useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface SplineSceneProps {
  scene: string;
  className?: string;
}

interface BoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  BoundaryState
> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SplineFallbackImage() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Image
        src="/images/brand/sinergia-bot-mini.png"
        alt="Bot interactivo de SinergIA Tech"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 500px"
        className="object-contain object-center"
      />
    </div>
  );
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Reenvía la posición global del mouse mapeada al rect actual del <canvas>
  // para que la cabeza y brazos del Bot 3D sigan el puntero en TODA la pantalla (incluso en miniatura 82x82px)
  useEffect(() => {
    let rafId = 0;
    let lastX = -1;
    let lastY = -1;

    const forwardPointer = () => {
      rafId = 0;
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const canvas = wrapper.querySelector('canvas');
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;

      const ux = Math.max(0, Math.min(1, lastX / Math.max(1, window.innerWidth)));
      const uy = Math.max(0, Math.min(1, lastY / Math.max(1, window.innerHeight)));
      const mappedX = rect.left + ux * rect.width;
      const mappedY = rect.top + uy * rect.height;

      const init: PointerEventInit = {
        clientX: mappedX,
        clientY: mappedY,
        screenX: mappedX,
        screenY: mappedY,
        pointerId: 1,
        pointerType: 'mouse',
        isPrimary: true,
        bubbles: true,
        cancelable: true,
      };

      const pEvt = new PointerEvent('pointermove', init);
      Object.defineProperty(pEvt, '__sinergiaForwarded', { value: true });
      canvas.dispatchEvent(pEvt);

      const mEvt = new MouseEvent('mousemove', init);
      Object.defineProperty(mEvt, '__sinergiaForwarded', { value: true });
      canvas.dispatchEvent(mEvt);
    };

    const onWindowPointerMove = (e: PointerEvent) => {
      if ((e as unknown as { __sinergiaForwarded?: boolean }).__sinergiaForwarded) return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(forwardPointer);
      }
    };

    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onWindowPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="h-full w-full">
      <SplineErrorBoundary fallback={<SplineFallbackImage />}>
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center">
              <span className="loader" aria-label="Cargando Bot 3D interactivo" />
            </div>
          }
        >
          <Spline scene={scene} className={className} />
        </Suspense>
      </SplineErrorBoundary>
    </div>
  );
}
