import { Suspense } from 'react';
import PLPClient from '@/components/store/PLPClient';

export const metadata = {
  title: 'All Gear',
  description: 'Browse the full ÆTHER AUDIO catalog — headphones, earbuds, speakers and turntables.',
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-[80dvh]" />}>
      <PLPClient />
    </Suspense>
  );
}
