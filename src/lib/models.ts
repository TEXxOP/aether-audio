import mongoose, { Schema, type InferSchemaType, type Model } from 'mongoose';
import type {
  APlusModule, CategorySlug, OrderStatus, UserRole,
} from '@/types';

/* --------------------------------- Product --------------------------------- */

const VariantSchema = new Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  hex: String,
  sku: { type: String, required: true },
  stock: { type: Number, default: 0 },
}, { _id: false });

const SpecSchema = new Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
}, { _id: false });

const BadgeSchema = new Schema({
  label: { type: String, required: true },
  tone: { type: String, enum: ['aether', 'neutral', 'sale'], default: 'neutral' },
}, { _id: false });

/**
 * A+ modules are stored as flexible subdocuments. The `type` field
 * discriminates which block the UI renders.
 */
const APlusModuleSchema = new Schema({
  type: {
    type: String,
    required: true,
    enum: ['story', 'specs-table', 'gallery', 'feature-grid', 'quote', 'sound-signature', 'comparison'],
  },
}, { _id: false, strict: false });

const ProductSchema = new Schema({
  slug: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  line: { type: String, default: '' },
  brand: { type: String, default: 'ÆTHER' },
  category: { type: String, enum: ['headphones', 'earbuds', 'speakers', 'turntables'] as CategorySlug[], required: true, index: true },
  price: { type: Number, required: true, min: 0 },
  compareAtPrice: { type: Number, min: 0 },
  shortDescription: { type: String, default: '' },
  description: { type: String, default: '' },
  images: { type: [String], default: [] },
  variants: { type: [VariantSchema], default: [] },
  specs: { type: [SpecSchema], default: [] },
  features: { type: [String], default: [] },
  aPlusModules: { type: [APlusModuleSchema], default: [] },
  badges: { type: [BadgeSchema], default: [] },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0, min: 0 },
  status: { type: String, enum: ['active', 'draft'], default: 'active', index: true },
  featured: { type: Boolean, default: false },
  bestseller: { type: Boolean, default: false },
}, { timestamps: true });

export type ProductDoc = InferSchemaType<typeof ProductSchema>;
export const ProductModel = (mongoose.models.Product ?? mongoose.model('Product', ProductSchema)) as Model<ProductDoc>;

/* ---------------------------------- Review --------------------------------- */

const ReviewSchema = new Schema({
  productSlug: { type: String, required: true, index: true },
  author: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  title: { type: String, required: true },
  body: { type: String, required: true },
  verified: { type: Boolean, default: false },
}, { timestamps: true });

export const ReviewModel = mongoose.models.Review ?? mongoose.model('Review', ReviewSchema);

/* ---------------------------------- Order ---------------------------------- */

const OrderLineSchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true },
  variantName: String,
  unitPrice: { type: Number, required: true },
  quantity: { type: Number, required: true },
  image: { type: String, default: '' },
}, { _id: false });

const OrderSchema = new Schema({
  orderNumber: { type: String, required: true, unique: true },
  email: { type: String, required: true, index: true },
  lines: { type: [OrderLineSchema], default: [] },
  subtotal: { type: Number, required: true },
  shipping: { type: Number, default: 0 },
  tax: { type: Number, default: 0 },
  total: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  status: { type: String, enum: ['paid', 'processing', 'shipped', 'delivered', 'cancelled'] as OrderStatus[], default: 'paid' },
  stripeSessionId: String,
  stripePaymentIntentId: String,
  shippingAddress: {
    name: String,
    line1: String,
    city: String,
    postalCode: String,
    country: String,
  },
}, { timestamps: true });

export const OrderModel = mongoose.models.Order ?? mongoose.model('Order', OrderSchema);

/* ----------------------------------- User ---------------------------------- */

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['customer', 'admin'] as UserRole[], default: 'customer' },
}, { timestamps: true });

export const UserModel = mongoose.models.User ?? mongoose.model('User', UserSchema);

/* --------------------------------- Exports --------------------------------- */

export type { APlusModule };
