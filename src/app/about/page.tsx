import Container from '@/components/ui/Container';
import EqualizerMark from '@/components/brand/EqualizerMark';

export const metadata = {
  title: 'Our Story',
  description: 'How ÆTHER AUDIO engineers instruments that disappear into the music.',
};

export default function AboutPage() {
  return (
    <Container className="pt-32 pb-24 lg:pt-40">
      <div className="mx-auto max-w-3xl">
        <EqualizerMark className="mb-6" />
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--color-aether)]">Our Story</p>
        <h1 className="mb-8 font-serif text-5xl sm:text-6xl leading-[1.02] text-balance">
          We build instruments, not accessories.
        </h1>
        <div className="space-y-6 text-lg leading-relaxed text-ash">
          <p>ÆTHER AUDIO began with a simple frustration: even expensive headphones imposed themselves on the music. A coloration. A presence. A compromise.</p>
          <p>So we started over — winding our own drivers, tuning by ear, and obsessing over the silence between notes as much as the notes themselves.</p>
          <p>The result is a catalog of four instruments, each engineered to vanish — so the only thing left is the recording, exactly as it was laid down.</p>
        </div>
      </div>
    </Container>
  );
}
