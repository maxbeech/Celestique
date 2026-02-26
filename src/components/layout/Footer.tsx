'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { footerNavigation, siteConfig } from '@/lib/navigation';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sand-light/70 hover:text-gold transition-colors duration-300
          relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0
          after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
      >
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const columns = [
    { title: 'Treatments', links: footerNavigation.treatments },
    { title: 'Company', links: footerNavigation.company },
    { title: 'Community', links: footerNavigation.community },
  ];

  return (
    <footer ref={ref} className="bg-charcoal text-sand-light">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {/* Main columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <Link href="/" className="inline-block">
              <Image
                src="/media/logos/logo-light_brown_bg.jpg"
                alt={siteConfig.name}
                width={160}
                height={48}
                className="rounded"
              />
            </Link>
            <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-sand-light/60">
              {siteConfig.description}
            </p>
          </motion.div>

          {/* Link columns */}
          {columns.map((col, i) => (
            <motion.div
              key={col.title}
              custom={i + 1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              <h3 className="font-serif text-sm font-semibold uppercase tracking-widest text-pearl">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3 font-sans text-sm">
                {col.links.map((link) => (
                  <FooterLink key={link.href} href={link.href}>
                    {link.name}
                  </FooterLink>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Legal links row */}
        <div className="mt-12 border-t border-sand-light/10 pt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-xs text-sand-light/50">
            {footerNavigation.legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-gold transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-sand-light/10 pt-6 sm:flex-row">
          <p className="font-sans text-xs text-sand-light/40">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            {/* Instagram */}
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-sand-light/50 hover:text-gold transition-colors duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            {/* Email */}
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className="font-sans text-xs text-sand-light/50 hover:text-gold transition-colors duration-300"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
