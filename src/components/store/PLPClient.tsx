'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Product, CategorySlug } from '@/types';
import { CATEGORIES } from '@/lib/site';
import { cn } from '@/lib/utils';
import Container from '@/components/ui/Container';
import ProductCard from '@/components/store/ProductCard';
import PLPFilters from '@/components/store/PLPFilters';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export default function PLPClient() {
  const params = useSearchParams();
  const initialCategory = (params.get('category') as CategorySlug | null) ?? null;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [category, setCategory] = useState<CategorySlug | null>(initialCategory);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sort, setSort] = useState<SortKey>('featured');

  // React to ?category= changes in the URL.
  useEffect(() => { setCategory(initialCategory); }, [initialCategory]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch('/api/products')
      .then((r) => r.ok ? r.json() : Promise.reject(r.statusText))
      .then((data: Product[]) => { if (!cancelled) { setProducts(data); setError(null); } })
      .catch(() => { if (!cancelled) setError('Could not load products. Is the database seeded?'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const priceCeiling = useMemo(
    () => Math.max(2000, ...products.map((p) => p.price), 2000),
    [products]
  );

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (category) list = list.filter((p) => p.category === category);
    switch (sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      default: list = [...list].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    }
    return list;
  }, [products, category, maxPrice, sort]);

  return (
    <Container className="pt-32 pb-24 lg:pt-40">
      {/* Header */}
      <div className="mb-10 flex flex-col gap-4 border-b border-white/5 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--color-aether)]">Shop</p>
          <h1 className="font-serif text-4xl sm:text-5xl">
            {category ? CATEGORIES.find((c) => c.slug === category)?.label : 'All Gear'}
          </h1>
        </div>
        <p className="text-sm text-ash">{filtered.length} instrument{filtered.length === 1 ? '' : 's'}</p>
      </div>

      <div className="flex flex-col gap-10 lg:flex-row">
        {/* Sidebar filters */}
        <aside className="lg:w-60 lg:shrink-0">
          <PLPFilters
            category={category}
            onCategory={setCategory}
            maxPrice={maxPrice}
            onMaxPrice={setMaxPrice}
            priceCeiling={priceCeiling}
            sort={sort}
            onSort={setSort}
          />
        </aside>

        {/* Grid */}
        <div className="flex-1">
          {loading ? (
            <GridSkeleton />
          ) : error ? (
            <ErrorState message={error} />
          ) : filtered.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i}>
          <div className="aspect-square animate-pulse bg-[var(--color-graphite)]" />
          <div className="mt-3 h-3 w-2/3 animate-pulse bg-white/10" />
        </div>
      ))}
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 border border-dashed border-white/15 py-24 text-center">
      <p className="text-2xl">🔇</p>
      <p className="font-serif text-2xl">{message}</p>
      <p className="max-w-sm text-sm text-ash">Run <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">npm run seed</code> from your terminal to load the catalog.</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 border border-dashed border-white/15 py-24 text-center">
      <p className="text-2xl">🎚️</p>
      <p className="font-serif text-2xl">Nothing matches that tuning.</p>
      <p className="text-sm text-ash">Try widening your filters.</p>
    </div>
  );
}
