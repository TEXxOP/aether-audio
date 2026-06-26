import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import { ProductModel } from '@/lib/models';
import { serializeProduct } from '@/lib/serialize';

export const dynamic = 'force-dynamic';

/** GET /api/products/[slug] — single product by slug. */
export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  try {
    await dbConnect();
    const doc = await ProductModel.findOne({ slug: params.slug }).lean();
    if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(serializeProduct(doc));
  } catch (err) {
    console.error('[GET /api/products/:slug]', err);
    return NextResponse.json({ error: 'Failed to load product' }, { status: 500 });
  }
}
