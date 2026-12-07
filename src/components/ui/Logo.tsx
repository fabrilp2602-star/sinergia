import { cn } from '@/lib/utils';
import Image from 'next/image';

interface LogoProps {
  tone?: 'auto' | 'dark-surface';
  className?: string;
}

export function Logo({ tone = 'auto', className }: LogoProps) {
  const isDarkSurface = tone === 'dark-surface';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-base font-semibold tracking-tight whitespace-nowrap shrink-0',
        isDarkSurface ? 'text-[#f4f5f7]' : 'text-[var(--text-primary)]',
        className
      )}
    >
      <Image
        src="/images/brand/sinergia-icon.png"
        alt=""
        width={30}
        height={30}
        priority
        className="h-[30px] w-[30px] shrink-0 object-contain"
      />
      <span>
        Sinerg<span className={isDarkSurface ? 'text-[#38bdf8]' : 'text-[var(--accent-tech)]'}>IA</span> Tech
      </span>
    </span>
  );
}
