import { Compass } from 'lucide-react';
import { brandConfig } from '@/config/brand';
import { cn } from '@/lib/utils/cn';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function BrandLogo({ className, size = 'md' }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 whitespace-nowrap shrink-0', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm',
          size === 'sm' ? 'h-7 w-7' : 'h-8 w-8'
        )}
      >
        <Compass className={size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]'} />
      </span>
      <span
        className={cn(
          'font-bold tracking-tight text-foreground',
          size === 'sm' ? 'text-base' : 'text-lg'
        )}
      >
        {brandConfig.name}
      </span>
    </span>
  );
}
