/**
 * ÆTHER AUDIO — site-wide brand + config constants.
 * Single source of truth for brand identity, currency formatting, nav, etc.
 */

export const SITE = {
  name: 'ÆTHER AUDIO',
  shortName: 'ÆTHER',
  tagline: 'Sound, engineered to disappear.',
  description:
    'Premium audio instruments — headphones, earbuds, speakers and turntables — engineered for obsessive detail and a sound that vanishes into the music.',
  url: 'https://aether-audio.example.com',
  locale: 'en_US',
  currency: 'USD',
  email: 'hello@aether.audio',
  social: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    x: 'https://x.com',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Headphones', href: '/products?category=headphones' },
  { label: 'Earbuds', href: '/products?category=earbuds' },
  { label: 'Speakers', href: '/products?category=speakers' },
  { label: 'Turntables', href: '/products?category=turntables' },
  { label: 'All Gear', href: '/products' },
] as const;

export const CATEGORIES = [
  { slug: 'headphones', label: 'Headphones', blurb: 'Over-ear statement pieces.' },
  { slug: 'earbuds', label: 'Earbuds', blurb: 'Disappearing fidelity.' },
  { slug: 'speakers', label: 'Speakers', blurb: 'Room-filling sculpture.' },
  { slug: 'turntables', label: 'Turntables', blurb: 'Analog, reimagined.' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

/** Format a number as USD currency. */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: SITE.currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

/** Stripe test-mode detection — controls whether checkout is live or "demo". */
export function getStripeStatus(): { live: boolean; reason?: string } {
  const secret = process.env.STRIPE_SECRET_KEY;
  const publishable = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  if (!secret || !publishable) {
    return { live: false, reason: 'Stripe keys not configured' };
  }
  return { live: true };
}
