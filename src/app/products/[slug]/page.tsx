import { notFound } from 'next/navigation';
import { dbConnect } from '@/lib/mongodb';
import { ProductModel } from '@/lib/models';
import { serializeProduct } from '@/lib/serialize';
import PDPClient from '@/components/store/PDPClient';

export const metadata = {
  title: 'Product',
  description: 'ÆTHER AUDIO product',
};

interface Props {
  params: { slug: string };
}

// TODO (Phase 4): full A+ detail page. For now, render a functional client view
// that fetches by slug, with a 404 fallback.
export default async function ProductDetailPage({ params }: Props) {
  await dbConnect();
  const doc = await ProductModel.findOne({ slug: params.slug, status: 'active' }).lean();
  if (!doc) notFound();
  const product = serializeProduct(doc);
  return <PDPClient product={product} />;
}
