import { GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 font-headline font-bold',
        className
      )}
    >
      <div
        className={cn(
          'flex items-center justify-center rounded-lg bg-primary p-2 text-primary-foreground'
        )}
      >
        <GraduationCap className="size-5" />
      </div>
      <span className={cn('text-xl text-foreground')}>GurukulAI</span>
    </div>
  );
}
