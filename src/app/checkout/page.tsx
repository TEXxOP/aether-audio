'use client';

import { useState } from 'react';
import { useCart, cartTotals } from '@/lib/cart-store';
import { formatPrice, getStripeStatus } from '@/lib/site';
import Container from '@/components/ui/Container';
import MagneticButton from '@/components/ui/MagneticButton';

// TODO (Phase 5): wire to real Stripe Checkout. For now shows the order summary
// and a demo-mode notice if Stripe keys aren't configured.
export default function CheckoutPage() {
  const { lines, clear } = useCart();
  const { subtotal, shipping, total } = cartTotals(lines);
  const stripe = getStripeStatus();
  const [placed, setPlaced] = useState(false);

  if (lines.length === 0 && !placed) {
    return (
      <Container className="flex min-h-[70dvh] flex-col items-center justify-center gap-4 pt-32 text-center">
        <p className="font-serif text-3xl">Nothing to check out.</p>
        <MagneticButton href="/products">Browse Gear →</MagneticButton>
      </Container>
    );
  }

  if (placed) {
    return (
      <Container className="flex min-h-[70dvh] flex-col items-center justify-center gap-4 pt-32 text-center">
        <p className="text-4xl">✅</p>
        <h1 className="font-serif text-4xl">Order confirmed (demo)</h1>
        <p className="max-w-md text-ash">This is a simulated confirmation. Once Stripe test keys are added, this flow creates a real Checkout Session and order record.</p>
        <MagneticButton href="/products">Keep Shopping →</MagneticButton>
      </Container>
    );
  }

  const onCheckout = async () => {
    if (stripe.live) {
      // Real Stripe flow wired in Phase 5.
      const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lines }) });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } else {
      setPlaced(true);
      clear();
    }
  };

  return (
    <Container className="pt-32 pb-24 lg:pt-40">
      <h1 className="mb-10 font-serif text-4xl sm:text-5xl">Checkout</h1>
      {!stripe.live && (
        <div className="mb-8 border border-[var(--color-aether)]/30 bg-[var(--color-aether)]/5 p-4 text-sm">
          ⚠️ <strong>Demo mode.</strong> Stripe keys not configured — checkout is simulated. Add <code className="rounded bg-white/10 px-1">STRIPE_SECRET_KEY</code> + <code className="rounded bg-white/10 px-1">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> to enable real payments.
        </div>
      )}
      <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
        <div className="space-y-4">
          {lines.map((l) => (
            <div key={l.key} className="flex items-center gap-4 border border-white/10 p-4">
              <img src={l.image} alt={l.name} className="h-16 w-16 object-cover" />
              <div className="flex-1">
                <p className="text-sm font-medium">{l.name}</p>
                <p className="text-xs text-ash">Qty {l.quantity}</p>
              </div>
              <p className="font-semibold tabular-nums">{formatPrice(l.price * l.quantity)}</p>
            </div>
          ))}
        </div>
        <aside className="h-fit border border-white/10 p-8">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em]">Total</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between text-ash"><dt>Shipping</dt><dd className="tabular-nums">{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd></div>
            <div className="my-3 h-px bg-white/10" />
            <div className="flex justify-between text-lg font-semibold"><dt>Total</dt><dd className="tabular-nums">{formatPrice(total)}</dd></div>
          </dl>
          <button onClick={onCheckout} className="mt-8 w-full bg-[var(--color-aether)] py-4 text-sm font-bold uppercase tracking-[0.15em] text-black hover:opacity-90">
            {stripe.live ? 'Pay Securely →' : 'Place Demo Order →'}
          </button>
        </aside>
      </div>
    </Container>
  );
}
