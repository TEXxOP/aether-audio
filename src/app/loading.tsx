import EqualizerMark from '@/components/brand/EqualizerMark';

export default function Loading() {
  return (
    <div className="flex min-h-[80dvh] flex-col items-center justify-center gap-6">
      <EqualizerMark />
      <p className="text-xs uppercase tracking-[0.3em] text-ash">Tuning…</p>
    </div>
  );
}
