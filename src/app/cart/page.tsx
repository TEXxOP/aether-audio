'use client';

import Link from 'next/link';
import { useCart, cartTotals } from '@/lib/cart-store';
import { formatPrice } from '@/lib/site';
import Container from '@/components/ui/Container';
import MagneticButton from '@/components/ui/MagneticButton';

export default function CartPage() {
  const { lines, setQuantity, remove } = useCart();
  const { subtotal, shipping, total } = cartTotals(lines);

  return (
    <Container className="pt-32 pb-24 lg:pt-40">
      <h1 className="mb-10 font-serif text-4xl sm:text-5xl">Your Cart</h1>
      {lines.length === 0 ? (
        <div className="flex flex-col items-center gap-4 border border-dashed border-white/15 py-24 text-center">
          <p className="font-serif text-2xl">Your cart is silent.</p>
          <MagneticButton href="/products">Browse Gear →</MagneticButton>
        </div>
      ) : (
        <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
          <ul className="divide-y divide-white/5">
            {lines.map((l) => (
              <li key={l.key} className="flex gap-5 py-6">
                <img src={l.image} alt={l.name} className="h-28 w-28 object-cover" />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">{l.name}</h3>
                      {l.variantName && <p className="text-sm text-ash">{l.variantName}</p>}
                    </div>
                    <p className="font-semibold tabular-nums">{formatPrice(l.price * l.quantity)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center border border-white/10">
                      <button onClick={() => setQuantity(l.key, l.quantity - 1)} className="h-8 w-8 hover:text-[var(--color-aether)]">–</button>
                      <span className="w-10 text-center text-sm tabular-nums">{l.quantity}</span>
                      <button onClick={() => setQuantity(l.key, l.quantity + 1)} className="h-8 w-8 hover:text-[var(--color-aether)]">+</button>
                    </div>
                    <button onClick={() => remove(l.key)} className="text-xs text-ash hover:text-snow">Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit border border-white/10 p-8">
            <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em]">Summary</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
              <div className="flex justify-between text-ash"><dt>Shipping</dt><dd className="tabular-nums">{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd></div>
              <div className="my-3 h-px bg-white/10" />
              <div className="flex justify-between text-base font-semibold"><dt>Total</dt><dd className="tabular-nums">{formatPrice(total)}</dd></div>
            </dl>
            <MagneticButton href="/checkout" className="mt-8 w-full">Checkout →</MagneticButton>
            <Link href="/products" className="mt-4 block text-center text-xs text-ash hover:text-snow">Continue shopping</Link>
          </aside>
        </div>
      )}
    </Container>
  );
}
