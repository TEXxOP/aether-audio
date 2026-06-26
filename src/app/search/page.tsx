'use client';

import { useState } from 'react';
import type { Product } from '@/types';
import Container from '@/components/ui/Container';
import ProductCard from '@/components/store/ProductCard';

export default function SearchPage() {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(false);

  const run = async (query: string) => {
    setQ(query);
    if (!query.trim()) { setResults(null); return; }
    setLoading(true);
    const res = await fetch(`/api/products?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setResults(data);
    setLoading(false);
  };

  return (
    <Container className="pt-32 pb-24 lg:pt-40">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--color-aether)]">Search</p>
        <h1 className="mb-8 font-serif text-4xl sm:text-5xl">Find your frequency.</h1>
        <input
          autoFocus
          value={q}
          onChange={(e) => run(e.target.value)}
          placeholder="Search headphones, speakers, turntables…"
          className="w-full border-b border-white/15 bg-transparent py-4 text-center text-lg placeholder:text-ash focus:border-[var(--color-aether)] focus:outline-none"
        />
      </div>

      {loading && <p className="mt-12 text-center text-sm text-ash">Searching…</p>}
      {results && (
        <div className="mt-12">
          {results.length === 0 ? (
            <p className="text-center text-sm text-ash">No results for “{q}”.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
              {results.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          )}
        </div>
      )}
    </Container>
  );
}
