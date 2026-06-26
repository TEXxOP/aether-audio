'use client';

import { useCart } from '@/lib/cart-store';

export default function CartButton({ count }: { count: number }) {
  const open = useCart((s) => s.open);
  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}
      className="relative flex h-9 items-center gap-2 px-2 text-snow transition-colors hover:text-[var(--color-aether)]"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 4h2.2l1.4 12.2a2 2 0 0 0 2 1.8h8.6a2 2 0 0 0 2-1.6L21 8H6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9.5" cy="20.5" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="17.5" cy="20.5" r="1.3" fill="currentColor" stroke="none" />
      </svg>
      <span className="text-[12px] font-medium tabular-nums">
        {count > 0 ? `(${count})` : ''}
      </span>
    </button>
  );
}
