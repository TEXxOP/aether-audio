import type { Product, Review, Order } from '@/types';

/**
 * Mongoose `_id`/`ObjectId` → plain JSON-safe shapes for the client.
 * Keeps `lean()` results from leaking Mongo internals orDates.
 */

function id(doc: { _id?: unknown }): string | undefined {
  if (!doc?._id) return undefined;
  return typeof doc._id === 'string' ? doc._id : String(doc._id);
}

export function serializeProduct(doc: any): Product {
  return {
    _id: id(doc),
    slug: doc.slug,
    name: doc.name,
    line: doc.line ?? '',
    brand: doc.brand ?? 'ÆTHER',
    category: doc.category,
    price: doc.price,
    compareAtPrice: doc.compareAtPrice,
    shortDescription: doc.shortDescription ?? '',
    description: doc.description ?? '',
    images: doc.images ?? [],
    variants: (doc.variants ?? []).map((v: any) => ({
      id: v.id, name: v.name, hex: v.hex, sku: v.sku, stock: v.stock ?? 0,
    })),
    specs: doc.specs ?? [],
    features: doc.features ?? [],
    aPlusModules: doc.aPlusModules ?? [],
    badges: doc.badges ?? [],
    rating: doc.rating ?? 0,
    reviewCount: doc.reviewCount ?? 0,
    status: doc.status ?? 'active',
    featured: doc.featured ?? false,
    bestseller: doc.bestseller ?? false,
    createdAt: doc.createdAt?.toISOString?.() ?? doc.createdAt,
    updatedAt: doc.updatedAt?.toISOString?.() ?? doc.updatedAt,
  } as Product;
}

export function serializeReview(doc: any): Review {
  return {
    _id: id(doc),
    productSlug: doc.productSlug,
    author: doc.author,
    rating: doc.rating,
    title: doc.title,
    body: doc.body,
    verified: doc.verified ?? false,
    createdAt: doc.createdAt?.toISOString?.() ?? doc.createdAt,
  } as Review;
}

export function serializeOrder(doc: any): Order {
  return {
    _id: id(doc),
    orderNumber: doc.orderNumber,
    email: doc.email,
    lines: doc.lines ?? [],
    subtotal: doc.subtotal,
    shipping: doc.shipping ?? 0,
    tax: doc.tax ?? 0,
    total: doc.total,
    currency: doc.currency ?? 'USD',
    status: doc.status ?? 'paid',
    stripeSessionId: doc.stripeSessionId,
    stripePaymentIntentId: doc.stripePaymentIntentId,
    shippingAddress: doc.shippingAddress,
    createdAt: doc.createdAt?.toISOString?.() ?? doc.createdAt,
  } as Order;
}
