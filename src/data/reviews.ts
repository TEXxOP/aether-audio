import type { Review } from '@/types';

/** Seed reviews tied to product slugs. */
export const REVIEWS: Review[] = [
  // Aether Pro
  {
    productSlug: 'aether-pro-headphones',
    author: 'Daniel R.',
    rating: 5,
    title: 'Genuinely disappeared on my head',
    body: 'I wore these for a six-hour flight and forgot I had them on. The ANC is the best I have used, and the beryllium drivers make strings and cymbals feel like they are in the room. Worth every penny.',
    verified: true,
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    productSlug: 'aether-pro-headphones',
    author: 'Priya M.',
    rating: 5,
    title: 'Replaced my studio monitors',
    body: 'I mix on these now. The midrange honesty is uncanny — I catch masking I never heard on my monitors. Fast charge is a lifesaver in the booth.',
    verified: true,
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
  },
  {
    productSlug: 'aether-pro-headphones',
    author: 'Tom B.',
    rating: 4,
    title: 'Sound is flawless, app needs work',
    body: 'The sound stage is enormous and ANC is class-leading. Knocking one star because the companion app crashed twice during setup. Hardware is 5 stars though.',
    verified: true,
    createdAt: new Date(Date.now() - 86400000 * 20).toISOString(),
  },
  // Pods Pro
  {
    productSlug: 'aether-pods-pro',
    author: 'Lena K.',
    rating: 5,
    title: 'Best earbuds I have owned',
    body: 'The dual driver setup is no gimmick — you can actually hear the separation. ANC is great on the subway and they never fall out on a run.',
    verified: true,
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
  },
  {
    productSlug: 'aether-pods-pro',
    author: 'Marcus T.',
    rating: 4,
    title: 'Phenomenal, with one caveat',
    body: 'Sound and ANC are best-in-class. The lime colorway is gorgeous. Battery is closer to 7.5 hours for me with ANC on, not 9 — still great.',
    verified: false,
    createdAt: new Date(Date.now() - 86400000 * 15).toISOString(),
  },
  // Monolith
  {
    productSlug: 'aether-monolith-speaker',
    author: 'Sofia A.',
    rating: 5,
    title: 'It belongs in a museum',
    body: 'I bought it for the looks and stayed for the sound. The spatial rendering fills my open-plan apartment perfectly. Bass is deep but never boomy.',
    verified: true,
    createdAt: new Date(Date.now() - 86400000 * 9).toISOString(),
  },
  {
    productSlug: 'aether-monolith-speaker',
    author: 'Victor H.',
    rating: 5,
    title: 'Worth the stretch',
    body: 'I agonized over the price for weeks. No regrets. It is a piece of furniture that happens to sound better than anything else I have owned.',
    verified: true,
    createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
  },
  // Deck One
  {
    productSlug: 'aether-deck-one',
    author: 'Anders L.',
    rating: 5,
    title: 'Brought me back to vinyl',
    body: 'Setup was 10 minutes and it sounded beautiful out of the box. The carbon tonearm tracks everything in my warped collection. Built-in preamp is a thoughtful touch.',
    verified: true,
    createdAt: new Date(Date.now() - 86400000 * 18).toISOString(),
  },
  // Studio
  {
    productSlug: 'aether-studio-headphones',
    author: 'Chen W.',
    rating: 5,
    title: 'Honest and revealing',
    body: 'These do not flatter your music — they tell you the truth. Exactly what I want for critical listening. Comfortable for long sessions too.',
    verified: true,
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
  },
  // Orb
  {
    productSlug: 'aether-orb-speaker',
    author: 'Nadia F.',
    rating: 4,
    title: 'Perfect for the beach',
    body: 'Tiny, loud, and survived being dropped in sand. Battery easily lasts a weekend. Not as bass-heavy as I hoped but the 360 sound is genuinely even.',
    verified: true,
    createdAt: new Date(Date.now() - 86400000 * 11).toISOString(),
  },
];
