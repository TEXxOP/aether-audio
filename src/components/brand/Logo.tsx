import { cn } from '@/lib/utils';
import { SITE } from '@/lib/site';

/**
 * ÆTHER wordmark. The Æ ligature is rendered in the brand accent color.
 */
export default function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <a
      href="/"
      onClick={onClick}
      aria-label={`${SITE.name} home`}
      className={cn('group inline-flex items-baseline gap-1 select-none', className)}
    >
      <span className="font-sans font-extrabold tracking-[0.18em] text-[15px] leading-none text-snow transition-colors">
        <span className="text-[var(--color-aether)]">Æ</span>THER
      </span>
      <span className="hidden sm:inline font-sans font-medium tracking-[0.4em] text-[9px] uppercase text-ash -translate-y-px transition-colors group-hover:text-aether">
        Audio
      </span>
    </a>
  );
}
