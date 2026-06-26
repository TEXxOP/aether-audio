'use client';

import { useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-[var(--color-aether)] text-black hover:opacity-90',
  ghost: 'bg-white/5 text-snow hover:bg-white/10 border border-white/10',
  outline: 'bg-transparent text-snow border border-white/20 hover:border-[var(--color-aether)] hover:text-[var(--color-aether)]',
};

const SIZES: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-[11px]',
  md: 'px-7 py-3.5 text-xs',
  lg: 'px-9 py-4.5 text-sm',
};

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Disable the magnetic pull (e.g. on touch). */
  magnetic?: boolean;
}

/**
 * A button/link that subtly drifts toward the cursor on hover.
 * Renders as a <Link> if `href` is set, else a <button>.
 */
export default function MagneticButton({
  children,
  variant = 'primary',
  size = 'md',
  className,
  magnetic = true,
  href,
  ...rest
}: BaseProps & { href?: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    if (!magnetic) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.25, y: y * 0.35 });
  };
  const reset = () => setOffset({ x: 0, y: 0 });

  const classes = cn(
    'group relative inline-flex items-center justify-center gap-2 font-bold uppercase tracking-[0.15em] transition-all duration-300 ease-out',
    VARIANTS[variant],
    SIZES[size],
    className
  );

  const inner = (
    <span className="relative z-10 flex items-center gap-2">{children}</span>
  );

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={classes} {...(rest as object)}>
          {inner}
        </Link>
      ) : (
        <button className={classes} {...rest}>
          {inner}
        </button>
      )}
    </div>
  );
}
