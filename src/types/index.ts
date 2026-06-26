/**
 * ÆTHER AUDIO — shared domain types.
 * These are the canonical shapes the API, Mongoose models, and UI all use.
 */

export type CategorySlug = 'headphones' | 'earbuds' | 'speakers' | 'turntables';

export interface Variant {
  id: string;
  name: string;       // e.g. "Carbon Black"
  hex?: string;       // swatch color
  sku: string;
  stock: number;
}

export interface SpecEntry {
  label: string;      // e.g. "Driver"
  value: string;      // e.g. "40mm beryllium"
}

export interface ProductBadge {
  label: string;
  tone?: 'aether' | 'neutral' | 'sale';
}

/* ----------------------------- A+ content modules ---------------------------- */
/* Polymorphic content blocks rendered on the product detail page. Each has a
   `type` discriminator so the UI can switch on it. */

export interface StoryModule {
  type: 'story';
  eyebrow: string;
  heading: string;
  body: string;
  image: string;
  align?: 'left' | 'right';
}

export interface SpecsTableModule {
  type: 'specs-table';
  heading: string;
  rows: SpecEntry[];
}

export interface GalleryModule {
  type: 'gallery';
  heading: string;
  images: string[];
}

export interface FeatureGridModule {
  type: 'feature-grid';
  heading: string;
  features: { icon: string; title: string; body: string }[];
}

export interface QuoteModule {
  type: 'quote';
  quote: string;
  attribution: string;
  role?: string;
}

export interface SoundSignatureModule {
  type: 'sound-signature';
  heading: string;
  /** 6 frequency-band values 0–100 controlling the visualizer + chart. */
  bands: { label: string; value: number }[];
}

export interface ComparisonModule {
  type: 'comparison';
  heading: string;
  columns: { label: string; highlight?: boolean }[];
  rows: { feature: string; cells: string[] }[];
}

export type APlusModule =
  | StoryModule
  | SpecsTableModule
  | GalleryModule
  | FeatureGridModule
  | QuoteModule
  | SoundSignatureModule
  | ComparisonModule;

/* --------------------------------- Product --------------------------------- */

export interface Product {
  _id?: string;
  slug: string;
  name: string;
  line: string;            // e.g. "Aether Pro"
  brand: string;           // "ÆTHER"
  category: CategorySlug;
  price: number;
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  images: string[];
  variants: Variant[];
  specs: SpecEntry[];
  features: string[];
  aPlusModules: APlusModule[];
  badges?: ProductBadge[];
  rating: number;
  reviewCount: number;
  status: 'active' | 'draft';
  featured?: boolean;
  bestseller?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

/* --------------------------------- Review ---------------------------------- */

export interface Review {
  _id?: string;
  productSlug: string;
  author: string;
  rating: number;          // 1–5
  title: string;
  body: string;
  verified: boolean;
  createdAt: string;
}

/* ---------------------------------- Order ---------------------------------- */

export interface OrderLine {
  name: string;
  slug: string;
  variantName?: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export type OrderStatus = 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  _id?: string;
  orderNumber: string;
  email: string;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
  status: OrderStatus;
  stripeSessionId?: string;
  stripePaymentIntentId?: string;
  shippingAddress?: {
    name: string;
    line1: string;
    city: string;
    postalCode: string;
    country: string;
  };
  createdAt: string;
}

/* ----------------------------------- User ---------------------------------- */

export type UserRole = 'customer' | 'admin';

export interface User {
  _id?: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}
