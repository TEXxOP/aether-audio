import Link from 'next/link';
import Container from '@/components/ui/Container';
import EqualizerMark from '@/components/brand/EqualizerMark';

export default function NotFound() {
  return (
    <Container className="flex min-h-[100dvh] flex-col items-center justify-center gap-6 text-center">
      <EqualizerMark />
      <p className="font-serif text-7xl sm:text-8xl">404</p>
      <p className="font-serif text-2xl">This frequency doesn't exist.</p>
      <Link href="/" className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-aether)] hover:underline">
        ← Back home
      </Link>
    </Container>
  );
}
