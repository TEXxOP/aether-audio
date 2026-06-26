import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import { ProductModel } from '@/lib/models';
import { serializeProduct } from '@/lib/serialize';

export const dynamic = 'force-dynamic';

/** GET /api/products — list active products, optional ?category= & ?q= filters. */
export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const q = searchParams.get('q');

    const filter: Record<string, unknown> = { status: 'active' };
    if (category) filter.category = category;
    if (q) filter.name = { $regex: q, $options: 'i' };

    const docs = await ProductModel.find(filter).sort({ featured: -1, createdAt: -1 }).lean();
    return NextResponse.json(docs.map(serializeProduct));
  } catch (err) {
    console.error('[GET /api/products]', err);
    return NextResponse.json(
      { error: 'Failed to load products. Ensure the database is seeded (npm run seed).' },
      { status: 500 }
    );
  }
}
