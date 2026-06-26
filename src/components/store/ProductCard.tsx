'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/site';
import { cn } from '@/lib/utils';

export default function ProductCard({ product }: { product: Product }) {
  const onSale = product.compareAtPrice && product.compareAtPrice > product.price;
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden bg-[var(--color-graphite)]">
        {product.images?.[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.bestseller && <Badge tone="aether">Bestseller</Badge>}
          {onSale && <Badge tone="sale">Sale</Badge>}
        </div>
        {/* Hover quick-view */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="block bg-white/95 py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.15em] text-black">
            View Product
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-ash">{product.line}</p>
          <h3 className="mt-0.5 text-sm font-medium leading-tight">{product.name}</h3>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold tabular-nums">{formatPrice(product.price)}</p>
          {onSale && (
            <p className="text-[11px] text-ash line-through tabular-nums">{formatPrice(product.compareAtPrice!)}</p>
          )}
        </div>
      </div>
    </Link>
  );
}

function Badge({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'aether' | 'neutral' | 'sale' }) {
  return (
    <span
      className={cn(
        'px-2 py-1 text-[9px] font-bold uppercase tracking-[0.15em]',
        tone === 'aether' && 'bg-[var(--color-aether)] text-black',
        tone === 'sale' && 'bg-red-500 text-white',
        tone === 'neutral' && 'bg-white/10 text-snow backdrop-blur'
      )}
    >
      {children}
    </span>
  );
}
