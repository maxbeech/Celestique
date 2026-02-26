import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllPages, mainNavigation, siteConfig } from '@/lib/navigation';
import type { NavItem } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'Sitemap',
  description: `Navigate all pages on the ${siteConfig.name} website.`,
};

function NavGroup({ item }: { item: NavItem }) {
  return (
    <div className="mb-8">
      <Link
        href={item.href}
        className="font-serif text-xl text-charcoal hover:text-gold transition-colors duration-300"
      >
        {item.name}
      </Link>
      {item.description && (
        <p className="font-sans text-sm text-charcoal-muted mt-1">{item.description}</p>
      )}
      {item.children && item.children.length > 0 && (
        <ul className="mt-3 ml-5 space-y-2">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                className="font-sans text-sm text-charcoal-light hover:text-gold transition-colors duration-300"
              >
                {child.name}
              </Link>
              {child.description && (
                <span className="text-xs text-charcoal-muted ml-2">&mdash; {child.description}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function SitemapPage() {
  return (
    <section className="section-padding min-h-screen">
      <div className="max-w-3xl mx-auto px-6 pt-20">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
          Navigation
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-12">Sitemap</h1>

        <div className="grid md:grid-cols-2 gap-x-12">
          {mainNavigation.map((item) => (
            <NavGroup key={item.href} item={item} />
          ))}
        </div>

        <hr className="border-sand my-10" />

        <div>
          <h2 className="font-serif text-xl text-charcoal mb-4">Legal</h2>
          <ul className="space-y-2">
            <li>
              <Link
                href="/privacy"
                className="font-sans text-sm text-charcoal-light hover:text-gold transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="font-sans text-sm text-charcoal-light hover:text-gold transition-colors"
              >
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
