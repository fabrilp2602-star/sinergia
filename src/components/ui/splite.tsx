'use client';

import { Component, Suspense, lazy, type ReactNode } from 'react';
import Image from 'next/image';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface SplineSceneProps {
  scene: string;
  className?: string;
}

interface BoundaryState {
  hasError: boolean;
}

class SplineErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, BoundaryState> {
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
        src="/images/brand/sinergia-hero-systems.png"
        alt="Visual interactivo de sistemas SinergIA Tech"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 600px"
        className="object-cover object-center opacity-90"
      />
    </div>
  );
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <SplineErrorBoundary fallback={<SplineFallbackImage />}>
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <span className="loader" aria-label="Cargando escena 3D interactiva" />
          </div>
        }
      >
        <Spline scene={scene} className={className} />
      </Suspense>
    </SplineErrorBoundary>
  );
}
