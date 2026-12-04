import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'dark-primary';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)] border border-transparent hover:shadow-[var(--neon-glow-tech)]',
  secondary:
    'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)] hover:border-[var(--accent-tech)]/50',
  ghost:
    'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] border border-transparent',
  'dark-primary':
    'bg-[#f4f5f7] text-[#080a0f] hover:bg-[#e2e8f0] border border-transparent hover:shadow-[var(--neon-glow-tech)]',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 py-2 text-xs font-medium',
  md: 'min-h-[44px] px-5 py-2.5 text-sm font-medium',
  lg: 'min-h-[48px] px-6 py-3 text-sm font-semibold',
};

const baseStyles =
  'tactile-press inline-flex max-w-full items-center justify-center gap-2 rounded-lg text-center whitespace-normal sm:whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  external?: boolean;
  onClick?: () => void;
}

export function LinkButton({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  external = false,
  onClick,
}: LinkButtonProps) {
  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
