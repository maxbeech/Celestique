'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';
import { siteConfig } from '@/lib/navigation';

const offerings = [
  {
    title: 'Workshops & Events',
    tagline: 'The Reset Ritual',
    description:
      'From group sound baths to full multi-modality reset days, our workshops bring together women seeking depth, restoration, and genuine connection in a carefully curated environment.',
    details: [
      'Group sound bath sessions',
      'The Reset Ritual: full-day wellness immersion',
      'Seasonal ceremonies and gatherings',
      'Educational wellness workshops',
    ],
    href: '/rituals/workshops',
    cta: 'Explore Workshops',
    image: '/media/photos/studio.jpg',
    highlight: 'Community',
  },
  {
    title: 'Main Character Collective',
    tagline: 'The Book Club',
    description:
      'An exclusive, women-only book club for those who crave fantasy worlds, epic love stories, and the kind of connection where you can giggle, gasp and kick your feet together. Limited to 20 members.',
    details: [
      'Fantasy and romance titles voted on monthly',
      'Private online community space',
      'Monthly in-person gatherings',
      'Cosy, intimate group of 20 maximum',
    ],
    href: '/rituals/book-club',
    cta: 'Join the Collective',
    image: '/media/photos/brand_illustration.jpg',
    highlight: 'Exclusive',
  },
];

export default function RitualsContent() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <>
      <PageHero
        eyebrow="Community & Events"
        title="The"
        titleItalic="Rituals"
        subtitle="Beyond individual treatments — a community of women choosing depth, connection, and intentional living."
      />

      {/* What are the rituals */}
      <section className="section-padding bg-warm-white">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-20">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              Our Community
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
              Where wellness becomes
              <br />
              <span className="italic font-light">a shared experience</span>
            </h2>
            <p className="font-sans text-charcoal-muted max-w-2xl mx-auto leading-relaxed">
              The most powerful transformations don't happen in isolation. They happen when
              women come together with intention — to heal, to laugh, to be truly seen, and
              to remember what it feels like to be alive in a body they love.
            </p>
          </FadeIn>

          <div className="space-y-20 md:space-y-28">
            {offerings.map((offering, i) => (
              <FadeIn key={offering.title} delay={0}>
                <div
                  className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
                    i % 2 === 1 ? '' : ''
                  }`}
                >
                  <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
                      <Image
                        src={offering.image}
                        alt={offering.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-charcoal/10" />
                      {/* Badge */}
                      <div className="absolute top-5 right-5 glass rounded-full px-4 py-1.5">
                        <span className="font-sans text-xs tracking-[0.15em] uppercase text-charcoal">
                          {offering.highlight}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                    <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-3">
                      {offering.tagline}
                    </p>
                    <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal mb-5">
                      {offering.title}
                    </h3>
                    <p className="font-sans text-charcoal-muted leading-relaxed mb-6">
                      {offering.description}
                    </p>
                    <ul className="space-y-2.5 mb-8">
                      {offering.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3 font-sans text-sm text-charcoal">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={offering.href}
                      className="inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.15em] text-charcoal hover:text-gold transition-colors duration-300 group/link border-b border-charcoal/20 hover:border-gold pb-0.5"
                    >
                      {offering.cta}
                      <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why community */}
      <section className="section-padding bg-charcoal relative overflow-hidden" ref={ref}>
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-accent-rose/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-dark mb-5">
              Why We Gather
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-warm-white mb-8 leading-tight">
              Healing is more powerful
              <br />
              <span className="italic font-light">when witnessed</span>
            </h2>
            <p className="font-sans text-sand-light/70 leading-relaxed max-w-2xl mx-auto mb-4">
              There is something that happens when women gather with genuine intention that
              simply cannot be replicated in one-on-one sessions. A group sound bath carries
              a quality of energy that solitary listening cannot.
            </p>
            <p className="font-sans text-sand-light/70 leading-relaxed max-w-2xl mx-auto">
              Our rituals and events are carefully held spaces — not performances, not
              Instagram moments. They are opportunities for real connection, real restoration,
              and the particular freedom that comes from being exactly who you are
              among women who understand.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-sand/30 relative overflow-hidden">
        <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-gold/10 blob pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-5">
              Join Us
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
              Find your
              <span className="italic font-light"> community</span>
            </h2>
            <p className="font-sans text-charcoal-muted mb-10 leading-relaxed">
              Whether it's a group sound bath, a full Reset Ritual, or a cosy book club
              gathering — there is a space here with your name on it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/rituals/workshops"
                className="px-8 py-3.5 bg-charcoal text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal-light transition-colors duration-300"
              >
                View Workshops
              </Link>
              <Link
                href="/rituals/book-club"
                className="px-8 py-3.5 border border-charcoal/30 text-charcoal font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal/5 transition-colors duration-300"
              >
                Book Club
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
