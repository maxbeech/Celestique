'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface Breadcrumb {
  label: string;
  href: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  titleItalic?: string; // italic second line
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  dark?: boolean; // dark bg (default) vs pearl bg
  centered?: boolean;
}

export default function PageHero({
  eyebrow,
  title,
  titleItalic,
  subtitle,
  breadcrumbs,
  dark = true,
  centered = true,
}: PageHeroProps) {
  const bg = dark ? 'bg-charcoal' : 'bg-pearl';
  const eyebrowColor = dark ? 'text-sand-dark' : 'text-charcoal-muted';
  const titleColor = dark ? 'text-warm-white' : 'text-charcoal';
  const subtitleColor = dark ? 'text-sand-light/70' : 'text-charcoal-muted';
  const crumbColor = dark ? 'text-sand-dark/60 hover:text-sand' : 'text-charcoal-muted hover:text-gold';

  return (
    <section className={`relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden ${bg}`}>
      {/* Grain */}
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* Decorative orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent-rose/5 rounded-full blur-3xl pointer-events-none" />

      <div className={`relative z-10 max-w-5xl mx-auto px-6 ${centered ? 'text-center' : ''}`}>
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <motion.nav
            className={`mb-6 flex items-center gap-2 font-sans text-xs uppercase tracking-[0.15em] ${centered ? 'justify-center' : ''}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.href} className="flex items-center gap-2">
                {i > 0 && <span className={`${eyebrowColor} opacity-40`}>/</span>}
                <Link href={crumb.href} className={`${crumbColor} transition-colors duration-300`}>
                  {crumb.label}
                </Link>
              </span>
            ))}
          </motion.nav>
        )}

        {/* Eyebrow */}
        {eyebrow && (
          <motion.p
            className={`font-sans text-xs tracking-[0.3em] uppercase ${eyebrowColor} mb-5`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {eyebrow}
          </motion.p>
        )}

        {/* Title */}
        <motion.h1
          className={`font-serif text-5xl md:text-6xl lg:text-7xl ${titleColor} leading-[1.05] mb-6`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {title}
          {titleItalic && (
            <>
              <br />
              <span className="italic font-light">{titleItalic}</span>
            </>
          )}
        </motion.h1>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            className={`font-sans text-base md:text-lg ${subtitleColor} max-w-2xl leading-relaxed ${centered ? 'mx-auto' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
