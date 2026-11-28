import { cn } from '@/lib/utils';

export function BrandLogo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center', compact ? 'w-9 overflow-hidden' : 'w-36', className)}>
      <img src="/Logo.png" alt="MedSinc" className="h-auto w-36 max-w-none object-contain" />
    </span>
  );
}