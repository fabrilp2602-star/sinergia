'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const liquidButtonVariants = cva(
  'relative inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold outline-none transition-[transform,box-shadow,background-color,color] duration-200 ease-out active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        brand:
          'text-white shadow-[0_0_0_1px_rgba(117,232,228,0.45)_inset,0_10px_28px_-10px_rgba(25,193,210,0.55)] bg-gradient-to-r from-[#02317d] via-[#0a65c7] to-[#19c1d2] hover:brightness-110 hover:-translate-y-0.5',
        glass:
          'liquid-glass-surface text-[#f2fbfd] hover:bg-[#19c1d2]/20 hover:-translate-y-0.5',
        outline:
          'border border-[var(--border-strong)] bg-[var(--bg-surface)]/80 text-[var(--text-primary)] backdrop-blur-md hover:bg-[var(--bg-surface-muted)] hover:-translate-y-0.5',
        metal:
          'text-[#f2fbfd] bg-gradient-to-b from-[#0a65c7] via-[#02317d] to-[#011a46] border border-[#75e8e4]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_24px_-12px_rgba(1,26,70,0.6)] hover:brightness-110 hover:-translate-y-0.5',
      },
      size: {
        default: 'min-h-11 px-6 py-2.5',
        lg: 'min-h-12 px-7 py-3 text-sm',
        xl: 'min-h-13 px-8 py-3.5 text-base',
      },
    },
    defaultVariants: {
      variant: 'brand',
      size: 'lg',
    },
  }
);

export interface LiquidButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof liquidButtonVariants> {
  asChild?: boolean;
}

export const LiquidButton = React.forwardRef<HTMLButtonElement, LiquidButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        data-slot="liquid-button"
        className={cn(liquidButtonVariants({ variant, size, className }))}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
LiquidButton.displayName = 'LiquidButton';

export { liquidButtonVariants };
