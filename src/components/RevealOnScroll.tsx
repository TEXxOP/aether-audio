'use client';

import { useEffect } from 'react';

/**
 * Global IntersectionObserver that flips `.reveal-init` → `.reveal-in` as
 * elements enter the viewport. Lightweight (no library) and works with SSR.
 *
 * Mark any element with `className="reveal-init"` (optionally `delay-{ms}`
 * via inline `style={{ transitionDelay }}`) to opt in.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal-init'));

    if (!('IntersectionObserver' in window) || els.length === 0) {
      els.forEach((el) => el.classList.add('reveal-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
