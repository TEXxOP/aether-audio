/**
 * ÆTHER AUDIO — database seed.
 * Run: npm run seed
 *
 * Loads a premium audio catalog (products + A+ modules + reviews + admin user)
 * into MongoDB. Idempotent: upserts by slug/email.
 */
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { dbConnect } from './mongodb';
import { ProductModel, ReviewModel, UserModel } from './models';
import { CATALOG } from '@/data/catalog';
import { REVIEWS } from '@/data/reviews';

const MONGODB_URI =
  process.env.MONGODB_URI ||
  'mongodb+srv://admin:cJwIICwwwTuYpw73@cluster0.3jdxe.mongodb.net/aether-audio';

async function main() {
  console.log('🔌 Connecting to MongoDB…');
  process.env.MONGODB_URI = MONGODB_URI;
  await dbConnect();

  // --- Admin user ---
  const email = process.env.ADMIN_EMAIL || 'admin@aether.audio';
  const password = process.env.ADMIN_PASSWORD || 'aether-admin-2024';
  const passwordHash = await bcrypt.hash(password, 12);
  await UserModel.findOneAndUpdate(
    { email },
    { $set: { name: 'ÆTHER Admin', email, passwordHash, role: 'admin' } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log(`👤 Admin user → ${email} (password: ${password})`);

  // --- Products (upsert by slug) ---
  for (const product of CATALOG) {
    await ProductModel.updateOne(
      { slug: product.slug },
      { $set: product },
      { upsert: true }
    );
    console.log(`🔊 ${product.slug} — ${product.name}`);
  }
  console.log(`✅ ${CATALOG.length} products upserted.`);

  // --- Reviews ---
  await ReviewModel.deleteMany({});
  await ReviewModel.insertMany(REVIEWS);
  console.log(`✅ ${REVIEWS.length} reviews inserted.`);

  console.log('\n🌱 Seed complete.');
  process.exit(0);
}

main().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
