import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import { ReviewModel, ProductModel } from '@/lib/models';
import { serializeReview } from '@/lib/serialize';

export const dynamic = 'force-dynamic';

/** GET /api/reviews?productSlug=... */
export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const productSlug = searchParams.get('productSlug');
    if (!productSlug) return NextResponse.json([]);
    const docs = await ReviewModel.find({ productSlug }).sort({ createdAt: -1 }).lean();
    return NextResponse.json(docs.map(serializeReview));
  } catch (err) {
    console.error('[GET /api/reviews]', err);
    return NextResponse.json({ error: 'Failed to load reviews' }, { status: 500 });
  }
}

/** POST /api/reviews — create a review + recompute product aggregate rating. */
export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    const { productSlug, author, rating, title, body: reviewBody } = body;

    if (!productSlug || !author || !rating || !title || !reviewBody) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }
    const r = Math.max(1, Math.min(5, Number(rating)));

    const doc = await ReviewModel.create({
      productSlug, author, rating: r, title, body: reviewBody, verified: false,
    });

    // Recompute aggregate on the product.
    const agg = await ReviewModel.aggregate([
      { $match: { productSlug } },
      { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]);
    if (agg[0]) {
      await ProductModel.updateOne(
        { slug: productSlug },
        { rating: Math.round(agg[0].avg * 10) / 10, reviewCount: agg[0].count }
      );
    }

    return NextResponse.json(serializeReview(doc), { status: 201 });
  } catch (err) {
    console.error('[POST /api/reviews]', err);
    return NextResponse.json({ error: 'Failed to create review' }, { status: 500 });
  }
}
