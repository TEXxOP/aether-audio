import Link from 'next/link';
import { SITE, CATEGORIES } from '@/lib/site';
import Logo from '@/components/brand/Logo';
import EqualizerMark from '@/components/brand/EqualizerMark';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 bg-[var(--color-void)]">
      {/* CTA band */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="mb-5 flex items-center gap-2 text-[var(--color-aether)]">
              <EqualizerMark />
              <span className="text-[11px] font-medium tracking-[0.25em] uppercase">Join the inner circle</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05] text-balance">
              Early drops, tuning notes, and the occasional <span className="italic text-[var(--color-aether)]">unreasonable</span> offer.
            </h2>
          </div>
          <form className="flex w-full max-w-md items-center gap-2 border-b border-white/15 pb-2 focus-within:border-[var(--color-aether)] transition-colors">
            <input
              type="email"
              required
              placeholder="you@frequency.com"
              className="w-full bg-transparent py-2 text-sm placeholder:text-ash focus:outline-none"
            />
            <button type="submit" className="shrink-0 text-xs font-semibold tracking-[0.2em] uppercase text-snow hover:text-[var(--color-aether)] transition-colors">
              Subscribe →
            </button>
          </form>
        </div>
      </div>

      {/* Link columns */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 pb-12">
        <div className="grid grid-cols-2 gap-8 border-t border-white/5 py-12 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-ash">{SITE.description}</p>
          </div>
          <FooterCol title="Shop" links={CATEGORIES.map((c) => ({ label: c.label, href: `/products?category=${c.slug}` }))} />
          <FooterCol title="Company" links={[
            { label: 'Our Story', href: '/about' },
            { label: 'Engineering', href: '/about' },
            { label: 'Sustainability', href: '/about' },
            { label: 'Press', href: '/about' },
          ]} />
          <FooterCol title="Support" links={[
            { label: 'Shipping', href: '/about' },
            { label: 'Returns', href: '/about' },
            { label: 'Warranty', href: '/about' },
            { label: 'Contact', href: '/about' },
          ]} />
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-8 text-xs text-ash sm:flex-row sm:items-center">
          <p>© {year} {SITE.name}. All rights reserved. A demo showcase, not a real retailer.</p>
          <div className="flex items-center gap-5">
            {Object.entries(SITE.social).map(([key, href]) => (
              <a key={key} href={href} target="_blank" rel="noreferrer" className="capitalize transition-colors hover:text-snow">{key}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-snow">{title}</h3>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-sm text-ash transition-colors hover:text-[var(--color-aether)]">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
