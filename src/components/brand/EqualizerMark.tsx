import { cn } from '@/lib/utils';

/**
 * Small animated equalizer — used as a brand mark. Bars animate only while
 * `active` is true to avoid perpetual motion when off-screen.
 */
export default function EqualizerMark({
  active = true,
  className,
  bars = 4,
}: {
  active?: boolean;
  className?: string;
  bars?: number;
}) {
  return (
    <div className={cn('flex items-end gap-[2px] h-3', className)} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={cn(
            'w-[2px] bg-[var(--color-aether)]',
            active ? 'eq-bar' : 'opacity-30'
          )}
          style={{ height: '100%', animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}
