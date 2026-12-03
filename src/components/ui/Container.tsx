import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide';
}

export function Container({ children, className, size = 'default' }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-5 sm:px-8',
        size === 'narrow' && 'max-w-[860px]',
        size === 'default' && 'max-w-[1200px]',
        size === 'wide' && 'max-w-[1340px]',
        className
      )}
    >
      {children}
    </div>
  );
}
