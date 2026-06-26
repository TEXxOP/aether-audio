'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart, cartTotals } from '@/lib/cart-store';
import { formatPrice } from '@/lib/site';
import { cn } from '@/lib/utils';

export default function CartDrawer() {
  const { lines, isOpen, close, setQuantity, remove } = useCart();
  const { count, subtotal, shipping, total } = cartTotals(lines);

  // Lock body scroll while open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  return (
    <div className={cn('fixed inset-0 z-[60]', isOpen ? 'pointer-events-auto' : 'pointer-events-none')} aria-hidden={!isOpen}>
      {/* Backdrop */}
      <div
        onClick={close}
        className={cn(
          'absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-500',
          isOpen ? 'opacity-100' : 'opacity-0'
        )}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={cn(
          'absolute right-0 top-0 flex h-[100dvh] w-full max-w-md flex-col bg-[var(--color-graphite)] border-l border-white/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">Your Cart</h2>
            <span className="text-xs text-ash">({count})</span>
          </div>
          <button onClick={close} aria-label="Close cart" className="text-ash transition-colors hover:text-snow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m6 6 12 12M6 18 18 6" strokeLinecap="round" /></svg>
          </button>
        </div>

        {/* Lines */}
        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="text-5xl">🎧</div>
              <p className="font-serif text-2xl">Your cart is silent.</p>
              <p className="max-w-xs text-sm text-ash">Add an instrument and let it sing.</p>
              <Link href="/products" onClick={close} className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-aether)] hover:underline">
                Browse Gear →
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-white/5">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-4 py-5">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded bg-[var(--color-graphite-light)]">
                    {line.image && <Image src={line.image} alt={line.name} fill sizes="80px" className="object-cover" />}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium leading-tight">{line.name}</p>
                        {line.variantName && <p className="mt-0.5 text-xs text-ash">{line.variantName}</p>}
                      </div>
                      <button onClick={() => remove(line.key)} aria-label={`Remove ${line.name}`} className="text-ash transition-colors hover:text-snow">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m6 6 12 12M6 18 18 6" strokeLinecap="round" /></svg>
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center border border-white/10">
                        <button onClick={() => setQuantity(line.key, line.quantity - 1)} aria-label="Decrease" className="flex h-7 w-7 items-center justify-center text-ash hover:text-snow">–</button>
                        <span className="w-8 text-center text-xs tabular-nums">{line.quantity}</span>
                        <button onClick={() => setQuantity(line.key, line.quantity + 1)} aria-label="Increase" className="flex h-7 w-7 items-center justify-center text-ash hover:text-snow">+</button>
                      </div>
                      <span className="text-sm font-medium tabular-nums">{formatPrice(line.price * line.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && (
          <div className="border-t border-white/10 px-6 py-5 space-y-3">
            <Row label="Subtotal" value={formatPrice(subtotal)} />
            <Row label="Shipping" value={shipping === 0 ? 'Free' : formatPrice(shipping)} muted />
            <div className="my-2 h-px bg-white/10" />
            <Row label="Total" value={formatPrice(total)} bold />
            <Link
              href="/checkout"
              onClick={close}
              className="mt-3 flex w-full items-center justify-center gap-2 bg-[var(--color-aether)] py-4 text-sm font-bold uppercase tracking-[0.15em] text-black transition-opacity hover:opacity-90"
            >
              Checkout <span aria-hidden>→</span>
            </Link>
            <p className="text-center text-[11px] text-ash">Free shipping over $250 · 30-day returns</p>
          </div>
        )}
      </aside>
    </div>
  );
}

function Row({ label, value, bold, muted }: { label: string; value: string; bold?: boolean; muted?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className={cn(muted ? 'text-ash' : 'text-snow/80')}>{label}</span>
      <span className={cn('tabular-nums', bold ? 'text-base font-semibold' : '')}>{value}</span>
    </div>
  );
}
