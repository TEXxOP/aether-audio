'use client';

import { CATEGORIES } from '@/lib/site';
import { cn } from '@/lib/utils';
import type { CategorySlug } from '@/types';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

interface Props {
  category: CategorySlug | null;
  onCategory: (c: CategorySlug | null) => void;
  maxPrice: number;
  onMaxPrice: (n: number) => void;
  priceCeiling: number;
  sort: SortKey;
  onSort: (s: SortKey) => void;
}

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price: Low → High' },
  { key: 'price-desc', label: 'Price: High → Low' },
  { key: 'rating', label: 'Top Rated' },
];

export default function PLPFilters({
  category, onCategory, maxPrice, onMaxPrice, priceCeiling, sort, onSort,
}: Props) {
  return (
    <div className="space-y-8 lg:sticky lg:top-28">
      {/* Category */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-snow">Category</h3>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => onCategory(null)}
              className={cn(
                'w-full text-left text-sm transition-colors',
                category === null ? 'text-[var(--color-aether)]' : 'text-ash hover:text-snow'
              )}
            >
              All Gear
            </button>
          </li>
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <button
                onClick={() => onCategory(c.slug)}
                className={cn(
                  'w-full text-left text-sm transition-colors',
                  category === c.slug ? 'text-[var(--color-aether)]' : 'text-ash hover:text-snow'
                )}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-snow">Max Price</h3>
        <input
          type="range"
          min={50}
          max={priceCeiling}
          step={50}
          value={maxPrice}
          onChange={(e) => onMaxPrice(Number(e.target.value))}
          className="w-full accent-[var(--color-aether)]"
        />
        <div className="mt-2 flex items-center justify-between text-xs text-ash">
          <span>$0</span>
          <span className="font-medium text-snow">${maxPrice.toLocaleString()}</span>
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-snow">Sort</h3>
        <ul className="space-y-1.5">
          {SORTS.map((s) => (
            <li key={s.key}>
              <button
                onClick={() => onSort(s.key)}
                className={cn(
                  'text-left text-sm transition-colors',
                  sort === s.key ? 'text-[var(--color-aether)]' : 'text-ash hover:text-snow'
                )}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
