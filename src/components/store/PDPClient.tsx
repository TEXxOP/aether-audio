'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/site';
import { cn } from '@/lib/utils';
import { useCart } from '@/lib/cart-store';
import Container from '@/components/ui/Container';
import MagneticButton from '@/components/ui/MagneticButton';
import EqualizerMark from '@/components/brand/EqualizerMark';

/**
 * Phase-1 functional PDP: gallery, variant picker, add-to-cart, specs, A+ modules.
 * The richer A+ rendering (sound-signature visualizer, parallax) arrives in Phase 4.
 */
export default function PDPClient({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [variantId, setVariantId] = useState(product.variants?.[0]?.id ?? '');
  const add = useCart((s) => s.add);

  const variant = product.variants?.find((v) => v.id === variantId);
  const onSale = product.compareAtPrice && product.compareAtPrice > product.price;

  const handleAdd = () => {
    add({
      productId: product._id ?? product.slug,
      slug: product.slug,
      name: product.name,
      image: product.images?.[0] ?? '',
      price: product.price,
      variantId: variant?.id,
      variantName: variant?.name,
    });
  };

  return (
    <Container className="pt-28 pb-24 lg:pt-36">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-xs text-ash">
        <span className="capitalize">{product.category}</span>
        <span>/</span>
        <span className="text-snow">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <div className="relative aspect-square overflow-hidden bg-[var(--color-graphite)]">
            {product.images?.[activeImage] && (
              <Image src={product.images[activeImage]} alt={product.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    'relative h-20 w-20 overflow-hidden border-2 transition-colors',
                    i === activeImage ? 'border-[var(--color-aether)]' : 'border-transparent opacity-60 hover:opacity-100'
                  )}
                >
                  <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="mb-3 flex items-center gap-3">
            <EqualizerMark bars={3} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ash">{product.line}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl leading-[1.05]">{product.name}</h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-semibold tabular-nums">{formatPrice(product.price)}</span>
            {onSale && <span className="text-ash line-through tabular-nums">{formatPrice(product.compareAtPrice!)}</span>}
            <span className="ml-1 text-sm text-ash">★ {product.rating.toFixed(1)} ({product.reviewCount})</span>
          </div>

          <p className="mt-6 text-ash">{product.shortDescription}</p>

          {/* Variants */}
          {product.variants?.length > 0 && (
            <div className="mt-8">
              <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em]">Finish</h3>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVariantId(v.id)}
                    className={cn(
                      'flex items-center gap-2 border px-4 py-2.5 text-sm transition-colors',
                      v.id === variantId ? 'border-[var(--color-aether)] text-snow' : 'border-white/10 text-ash hover:text-snow'
                    )}
                  >
                    {v.hex && <span className="h-3 w-3 rounded-full border border-white/20" style={{ background: v.hex }} />}
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stock */}
          <p className="mt-6 text-xs text-ash">
            {(variant?.stock ?? 0) > 0 ? (
              <span className="text-[var(--color-aether)]">● In stock — ships within 24h</span>
            ) : 'Out of stock'}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton onClick={handleAdd} size="lg" magnetic={false}>Add to Cart</MagneticButton>
            <MagneticButton href="/cart" variant="outline" size="lg">View Cart</MagneticButton>
          </div>

          {/* Quick features */}
          {product.features?.length > 0 && (
            <ul className="mt-10 grid grid-cols-2 gap-3 border-t border-white/5 pt-8 text-sm">
              {product.features.slice(0, 4).map((f) => (
                <li key={f} className="flex items-center gap-2 text-ash">
                  <span className="text-[var(--color-aether)]">✦</span> {f}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Specs */}
      {product.specs?.length > 0 && (
        <section className="mt-20 border-t border-white/5 pt-16">
          <h2 className="mb-8 font-serif text-3xl sm:text-4xl">Specifications</h2>
          <dl className="grid gap-x-12 gap-y-4 sm:grid-cols-2">
            {product.specs.map((s) => (
              <div key={s.label} className="flex justify-between border-b border-white/5 pb-3 text-sm">
                <dt className="text-ash">{s.label}</dt>
                <dd className="font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* A+ modules (rich rendering arrives in Phase 4) */}
      {product.aPlusModules?.length > 0 && (
        <section className="mt-20 border-t border-white/5 pt-16">
          <h2 className="mb-8 font-serif text-3xl sm:text-4xl">The Story</h2>
          <div className="space-y-12">
            {product.aPlusModules.map((m, i) => (
              <div key={i} className="border border-white/10 bg-[var(--color-graphite)] p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-aether)]">{m.type}</p>
                <p className="mt-2 text-ash">{JSON.stringify(m).slice(0, 200)}…</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
