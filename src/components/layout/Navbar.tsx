'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/site';
import { useCart } from '@/lib/cart-store';
import { cn } from '@/lib/utils';
import Logo from '@/components/brand/Logo';
import CartButton from '@/components/layout/CartButton';
import EqualizerMark from '@/components/brand/EqualizerMark';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change.
  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'glass-dark border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      )}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: mobile menu toggle + logo */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden -ml-1 flex h-9 w-9 flex-col items-center justify-center gap-[5px]"
          >
            <span className={cn('block h-px w-5 bg-snow transition-all', mobileOpen && 'translate-y-[3px] rotate-45')} />
            <span className={cn('block h-px w-5 bg-snow transition-all', mobileOpen && '-translate-y-[3px] -rotate-45')} />
          </button>
          <Logo />
        </div>

        {/* Center: primary nav */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname === link.href.split('?')[0];
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'group relative text-[13px] font-medium tracking-wide transition-colors',
                    active ? 'text-snow' : 'text-ash hover:text-snow'
                  )}
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-[var(--color-aether)] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: search + account + cart */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/search"
            aria-label="Search"
            className="flex h-9 w-9 items-center justify-center text-ash transition-colors hover:text-snow"
          >
            <SearchIcon />
          </Link>
          <Link
            href="/account"
            aria-label="Account"
            className="hidden sm:flex h-9 w-9 items-center justify-center text-ash transition-colors hover:text-snow"
          >
            <UserIcon />
          </Link>
          <CartButton count={cartCount} />
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-500 ease-out',
          mobileOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <ul className="mx-auto max-w-[1400px] px-4 sm:px-6 py-6 space-y-1">
          {NAV_LINKS.map((link, i) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="flex items-center justify-between border-b border-white/5 py-4 text-2xl font-serif"
              >
                {link.label}
                <span className="text-xs text-ash font-sans">0{i + 1}</span>
              </Link>
            </li>
          ))}
          <li className="pt-4 flex items-center gap-4 text-sm text-ash">
            <Link href="/account" className="hover:text-snow">Account</Link>
            <span aria-hidden>·</span>
            <Link href="/search" className="hover:text-snow">Search</Link>
          </li>
        </ul>
      </div>

      {/* Live equalizer mark — only when scrolled */}
      <div className="pointer-events-none absolute left-1/2 top-full hidden -translate-x-1/2 lg:block">
        <EqualizerMark active={scrolled} className="-mt-6" />
      </div>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" strokeLinecap="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" strokeLinecap="round" />
    </svg>
  );
}
