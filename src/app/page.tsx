'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import SpotlightReveal from '@/components/effects/SpotlightReveal';
import Container from '@/components/ui/Container';
import MagneticButton from '@/components/ui/MagneticButton';
import EqualizerMark from '@/components/brand/EqualizerMark';
import { CATEGORIES } from '@/lib/site';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=2000&q=80';

export default function HomePage() {
  const [radius, setRadius] = useState(460);

  useEffect(() => {
    const get = () => (window.innerWidth < 640 ? 260 : 460);
    setRadius(get());
    const onResize = () => setRadius(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div className="relative">
      {/* ============================ HERO ============================ */}
      <section className="relative h-[100dvh] w-full overflow-hidden">
        <SpotlightReveal imageSrc={HERO_IMAGE} baseRadius={radius}>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <div className="mb-6 flex items-center gap-2 text-[var(--color-aether)]">
              <EqualizerMark />
              <span className="text-[11px] font-medium tracking-[0.3em] uppercase">
                New · Aether Pro
              </span>
            </div>
            <h1 className="font-serif text-[clamp(2.8rem,9vw,8rem)] leading-[0.95] tracking-tight text-balance">
              Sound, engineered
              <br />
              to <span className="italic text-[var(--color-aether)]">disappear.</span>
            </h1>
          </div>
        </SpotlightReveal>

        {/* Hint + CTA pinned to bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
          <Container className="flex flex-col items-center gap-6 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <p className="pointer-events-auto max-w-xs text-sm text-ash">
              Move your cursor across the surface. What looks like a product shot is actually a living frequency spectrum.
            </p>
            <div className="pointer-events-auto flex items-center gap-3">
              <MagneticButton href="/products/aether-pro-headphones" size="md">
                Hear the Pro →
              </MagneticButton>
              <MagneticButton href="/products" variant="outline" size="md">
                Shop All
              </MagneticButton>
            </div>
          </Container>
        </div>
      </section>

      {/* ============================ MARQUEE ============================ */}
      <section className="border-y border-white/5 py-5 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-12">
              {['40mm Beryllium Drivers', 'Lossless Hi-Res Audio', '48hr Battery', 'Adaptive ANC', 'Spatial Audio', 'Hand-Tuned'].map((t) => (
                <span key={t} className="flex items-center gap-12 text-sm font-medium tracking-wide text-ash">
                  {t}
                  <span className="text-[var(--color-aether)]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ============================ CATEGORIES ============================ */}
      <section className="py-24 lg:py-32">
        <Container>
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="reveal-init">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--color-aether)]">The Catalog</p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">Four instruments.<br />One obsession.</h2>
            </div>
            <Link href="/products" className="reveal-init text-sm text-ash transition-colors hover:text-snow">
              View everything →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="reveal-init group relative aspect-[3/4] overflow-hidden bg-[var(--color-graphite)]"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <img
                  src={CATEGORY_IMAGES[cat.slug]}
                  alt={cat.label}
                  className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-105 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-serif text-2xl">{cat.label}</h3>
                  <p className="mt-1 text-xs text-ash">{cat.blurb}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-aether)] opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Explore →
                  </span>
                </div>
                <span className="absolute right-4 top-4 text-[10px] font-medium tabular-nums text-ash">0{i + 1}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ============================ MANIFESTO ============================ */}
      <section className="relative overflow-hidden py-28 lg:py-40">
        <div className="absolute inset-0 bg-noise opacity-[0.04]" />
        <Container className="relative">
          <div className="mx-auto max-w-4xl text-center reveal-init">
            <EqualizerMark className="mx-auto mb-8" />
            <p className="font-serif text-3xl leading-[1.25] text-balance sm:text-4xl lg:text-5xl">
              We don't build headphones. We remove the space between you and the recording — every driver wound by hand, every cabinet tuned by ear, every material chosen for the silence it keeps.
            </p>
            <p className="mt-8 text-sm uppercase tracking-[0.3em] text-ash">— The ÆTHER Engineering Team</p>
          </div>
        </Container>
      </section>

      {/* ============================ FEATURE CTA ============================ */}
      <section className="pb-28 lg:pb-40">
        <Container>
          <div className="reveal-init relative overflow-hidden border border-white/10 bg-gradient-to-br from-[var(--color-graphite)] to-black p-10 sm:p-16 lg:p-20">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[var(--color-aether)] opacity-10 blur-3xl" />
            <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="max-w-xl font-serif text-4xl leading-[1.05] sm:text-5xl text-balance">
                  The Aether Pro is <span className="italic text-[var(--color-aether)]">shipping now.</span>
                </h2>
                <p className="mt-4 max-w-md text-ash">Flagship reference headphones. 40mm beryllium. Adaptive ANC. A sound stage that doesn't exist in this price tier.</p>
              </div>
              <MagneticButton href="/products/aether-pro-headphones" size="lg">
                Explore the Pro →
              </MagneticButton>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

const CATEGORY_IMAGES: Record<string, string> = {
  headphones: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
  earbuds: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=900&q=80',
  speakers: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80',
  turntables: 'https://images.unsplash.com/photo-1461360228754-6e81c478b882?auto=format&fit=crop&w=900&q=80',
};
