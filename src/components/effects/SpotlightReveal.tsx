'use client';

import { useEffect, useRef } from 'react';

interface SpotlightRevealProps {
  /** Top layer: a static image that gets "cut away" by the cursor. */
  imageSrc: string;
  /** Bottom layer: an always-on animated audio waveform canvas revealed under the spotlight. */
  accentColor?: string;
  baseRadius?: number;
  children?: React.ReactNode;
}

/**
 * ÆTHER AUDIO — Spotlight Reveal.
 *
 * An interactive cursor-following SVG spotlight mask. The user's pointer carves
 * a hole through a static image layer, revealing an animated audio waveform
 * canvas underneath — "sound made visible". On touch devices the spotlight
 * follows the finger.
 *
 * Carries over the original Nike spotlight mechanic, retuned for the audio brand:
 *  - the masked top layer is a product/lifestyle image
 *  - the revealed bottom layer is a live equalizer/waveform canvas (no more
 *    expiring CDN video tokens)
 *  - 6 trail circles ease toward the pointer (leader 0.2, followers 0.35)
 */
export default function SpotlightReveal({
  imageSrc,
  accentColor = '#C8FF00',
  baseRadius = 460,
  children,
}: SpotlightRevealProps) {
  const NUM_TRAILS = 6;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef(
    Array.from({ length: NUM_TRAILS }, () => ({ x: -1000, y: -1000 }))
  );

  // Animated waveform on the revealed layer.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let w = 0, h = 0, dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Deep gradient base.
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#0d0d10');
      grad.addColorStop(1, '#000000');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const mid = h / 2;

      // Primary glowing waveform — sine-superposition.
      ctx.lineWidth = 2;
      ctx.strokeStyle = accentColor;
      ctx.shadowColor = accentColor;
      ctx.shadowBlur = 24;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const n =
          Math.sin(x * 0.012 + t * 0.0018) * 28 +
          Math.sin(x * 0.03 - t * 0.0026) * 14 +
          Math.sin(x * 0.06 + t * 0.0033) * 7;
        const y = mid + n * (0.6 + 0.4 * Math.sin(t * 0.0009));
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Mirror (dimmer) for stereo feel.
      ctx.globalAlpha = 0.35;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const n =
          Math.sin(x * 0.014 - t * 0.0016) * 22 +
          Math.sin(x * 0.028 + t * 0.0022) * 12;
        const y = mid - n * 0.7;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      // Equalizer bars across the bottom.
      const bars = Math.max(24, Math.floor(w / 26));
      const gap = w / bars;
      for (let i = 0; i < bars; i++) {
        const amp =
          (Math.sin(i * 0.5 + t * 0.004) * 0.5 + 0.5) *
          (0.35 + 0.65 * (Math.sin(i * 0.22 + t * 0.0026) * 0.5 + 0.5));
        const bh = amp * h * 0.28;
        const x = i * gap + gap * 0.3;
        ctx.fillStyle = accentColor;
        ctx.globalAlpha = 0.12 + amp * 0.18;
        ctx.fillRect(x, h - bh, Math.max(1, gap * 0.45), bh);
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [accentColor]);

  // Cursor/touch spotlight trail.
  useEffect(() => {
    let targetX = window.innerWidth / 2, targetY = window.innerHeight / 2;

    const onMove = (e: MouseEvent) => { targetX = e.clientX; targetY = e.clientY; };
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) { targetX = e.touches[0].clientX; targetY = e.touches[0].clientY; }
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });

    let raf = 0;
    const animate = () => {
      const points = pointsRef.current;
      points[0].x += (targetX - points[0].x) * 0.2;
      points[0].y += (targetY - points[0].y) * 0.2;
      for (let i = 1; i < points.length; i++) {
        points[i].x += (points[i - 1].x - points[i].x) * 0.35;
        points[i].y += (points[i - 1].y - points[i].y) * 0.35;
      }
      for (let i = 0; i < points.length; i++) {
        const circle = document.getElementById(`trail-${i}`);
        if (circle) {
          circle.setAttribute('cx', points[i].x.toString());
          circle.setAttribute('cy', points[i].y.toString());
        }
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-black">
      {/* Revealed layer: animated waveform */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />

      {/* Optional overlaid content (sits above canvas, below mask) */}
      {children}

      {/* Spotlight-masked image layer */}
      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="spotHole">
            <stop offset="0%" stopColor="black" stopOpacity="1" />
            <stop offset="60%" stopColor="black" stopOpacity="0.85" />
            <stop offset="100%" stopColor="black" stopOpacity="0" />
          </radialGradient>
          <mask id="spotlight-mask" maskContentUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect width="100%" height="100%" fill="white" />
            {Array.from({ length: NUM_TRAILS }).reverse().map((_, rev) => {
              const i = NUM_TRAILS - 1 - rev;
              return (
                <circle
                  key={`trail-${i}`}
                  id={`trail-${i}`}
                  cx="-1000"
                  cy="-1000"
                  r={baseRadius - i * 38}
                  fill="url(#spotHole)"
                  opacity={1 - i * 0.15}
                />
              );
            })}
          </mask>
        </defs>
        <image
          href={imageSrc}
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
          mask="url(#spotlight-mask)"
        />
      </svg>
    </div>
  );
}
