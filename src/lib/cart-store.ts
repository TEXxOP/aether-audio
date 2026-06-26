'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartLineInput {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  variantId?: string;
  variantName?: string;
  /** Optional free-form line, e.g. color/size as a human string. */
  option?: string;
}

export interface CartLine extends CartLineInput {
  /** Unique key = productId + variantId (+ option) so duplicates merge. */
  key: string;
  quantity: number;
}

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (item: CartLineInput, qty?: number) => void;
  remove: (key: string) => void;
  setQuantity: (key: string, qty: number) => void;
  clear: () => void;
}

function lineKey(i: CartLineInput): string {
  return [i.productId, i.variantId ?? '_', i.option ?? '_'].join('::');
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,

      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),

      add: (item, qty = 1) =>
        set((s) => {
          const key = lineKey(item);
          const existing = s.lines.find((l) => l.key === key);
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                l.key === key ? { ...l, quantity: l.quantity + qty } : l
              ),
              isOpen: true,
            };
          }
          return { lines: [...s.lines, { ...item, key, quantity: qty }], isOpen: true };
        }),

      remove: (key) => set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),

      setQuantity: (key, qty) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.key === key ? { ...l, quantity: Math.max(0, qty) } : l))
            .filter((l) => l.quantity > 0),
        })),

      clear: () => set({ lines: [] }),
    }),
    { name: 'aether-cart' }
  )
);

/** Derived cart totals (called inside components via useCart selector). */
export function cartTotals(lines: CartLine[]) {
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const shipping = subtotal > 250 || subtotal === 0 ? 0 : 18;
  const tax = subtotal * 0.0;
  const total = subtotal + shipping + tax;
  return { count, subtotal, shipping, tax, total };
}
