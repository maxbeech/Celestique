'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';
import { siteConfig } from '@/lib/navigation';

const workshops = [
  {
    name: 'The Reset Ritual',
    type: 'Signature Event',
    duration: 'Half-day (3.5 hours)',
    capacity: 'Up to 8 women',
    description:
      'Our flagship workshop — a deeply intentional half-day that guides you through the full Celestique Method experience in a small group setting. You will move through a grounding welcome circle, a guided lymphatic self-drainage practice, an extended group sound bath, and close with a sharing circle and journal practice.',
    includes: [
      'Welcome tea and grounding ritual',
      'Guided lymphatic self-drainage practice',
      '75-minute group sound bath',
      'Sharing circle and reflection',
      'Take-home journal prompts and self-care guidance',
      'Seasonal herbal tea throughout',
    ],
    when: 'Seasonal — dates announced monthly',
    badge: 'Most Popular',
    badgeColor: 'bg-gold/15 text-gold border-gold/30',
  },
  {
    name: 'Group Sound Bath',
    type: 'Regular Offering',
    duration: '60–75 minutes',
    capacity: 'Up to 12 women',
    description:
      'An accessible introduction to sound healing in a beautifully held group setting. Arrive, settle in, and let the sound do the rest. No prior experience needed — just a willingness to receive.',
    includes: [
      'Welcome and brief introduction',
      '60-minute crystal singing bowl sound bath',
      'Guided return to waking awareness',
      'Herbal tea and post-bath reflection time',
    ],
    when: 'Twice monthly — check our Instagram for dates',
    badge: 'Ongoing',
    badgeColor: 'bg-sand/30 text-charcoal-muted border-sand',
  },
  {
    name: 'The Lymph & Light Workshop',
    type: 'Educational Workshop',
    duration: '2 hours',
    capacity: 'Up to 10 women',
    description:
      'A hands-on educational workshop covering the anatomy and function of the lymphatic system, practical self-drainage techniques you can use at home, and an introduction to LED and infrared therapy.',
    includes: [
      'Educational presentation on lymphatic health',
      'Hands-on self-drainage technique practice',
      'Introduction to LED and infrared therapy',
      'Q&A and personalised advice',
      'Take-home reference guide',
    ],
    when: 'Monthly — booking required in advance',
    badge: 'Educational',
    badgeColor: 'bg-accent-rose/15 text-accent-rose border-accent-rose/30',
  },
];

export default function WorkshopsContent() {
  const [cardsRef, cardsInView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <>
      <PageHero
        eyebrow="Community Events"
        title="Workshops &"
        titleItalic="Events"
        subtitle="Carefully held spaces for women seeking restoration, education, and genuine connection through the healing arts."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'The Rituals', href: '/rituals' },
          { label: 'Workshops & Events', href: '/rituals/workshops' },
        ]}
      />

      {/* Introduction */}
      <section className="section-padding bg-warm-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn direction="left">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/media/photos/studio.jpg"
                  alt="Celestique Method workshop space"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Floating info card */}
                <div className="absolute bottom-5 left-5 glass rounded-xl p-5 max-w-[220px]">
                  <p className="font-serif text-2xl text-charcoal mb-1">Intimate</p>
                  <p className="font-sans text-xs text-charcoal-muted leading-relaxed">
                    Small groups. Big shifts. Every time.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-5">
                Why We Gather
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
                Workshops designed
                <br />
                <span className="italic font-light">to move you</span>
              </h2>
              <div className="space-y-4 font-sans text-charcoal-muted leading-relaxed">
                <p>
                  Every workshop at Celestique Method is designed as a complete experience —
                  not a class, not a performance, but a genuinely held space in which something
                  real can happen.
                </p>
                <p>
                  Our groups are intentionally small. We cap numbers not to be exclusive, but
                  because we have found that intimate gatherings create the conditions for the
                  kind of depth that transforms rather than merely relaxes.
                </p>
                <p>
                  Whether you are coming to learn, to reset, or simply to be somewhere that
                  feels different from everywhere else — you belong here.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Workshops */}
      <section className="section-padding bg-pearl" ref={cardsRef}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={cardsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              Current Offerings
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
              Choose your ritual
            </h2>
            <p className="font-sans text-charcoal-muted max-w-lg mx-auto leading-relaxed">
              Each offering is designed for a different depth of experience. All require
              only one thing: your willingness to arrive.
            </p>
          </motion.div>

          <div className="space-y-6">
            {workshops.map((workshop, i) => (
              <motion.div
                key={workshop.name}
                className="bg-warm-white rounded-2xl overflow-hidden shadow-soft border border-sand/20"
                initial={{ opacity: 0, y: 30 }}
                animate={cardsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <div className="grid md:grid-cols-[1fr_auto] gap-0">
                  <div className="p-8 md:p-10">
                    <div className="flex items-start justify-between gap-4 mb-5 flex-wrap">
                      <div>
                        <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-2">
                          {workshop.type}
                        </p>
                        <h3 className="font-serif text-2xl md:text-3xl text-charcoal">{workshop.name}</h3>
                      </div>
                      <span
                        className={`inline-block border rounded-full px-3 py-1 font-sans text-xs ${workshop.badgeColor}`}
                      >
                        {workshop.badge}
                      </span>
                    </div>

                    <p className="font-sans text-charcoal-muted leading-relaxed mb-6">
                      {workshop.description}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-6 mb-7">
                      <div>
                        <p className="font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted mb-3">
                          What's included
                        </p>
                        <ul className="space-y-1.5">
                          {workshop.includes.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 font-sans text-sm text-charcoal">
                              <span className="mt-1.5 w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="space-y-4">
                          <div>
                            <p className="font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted mb-1">
                              Duration
                            </p>
                            <p className="font-serif text-lg text-charcoal">{workshop.duration}</p>
                          </div>
                          <div>
                            <p className="font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted mb-1">
                              Group size
                            </p>
                            <p className="font-serif text-lg text-charcoal">{workshop.capacity}</p>
                          </div>
                          <div>
                            <p className="font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted mb-1">
                              When
                            </p>
                            <p className="font-sans text-sm text-charcoal-muted">{workshop.when}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <a
                      href={siteConfig.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.15em] text-charcoal hover:text-gold transition-colors duration-300 group/link border-b border-charcoal/20 hover:border-gold pb-0.5"
                    >
                      Reserve Your Spot
                      <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Private events */}
      <section className="section-padding bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/4 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-dark mb-5">
              Private Events
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-warm-white mb-6">
              Celebrate your circle privately
            </h2>
            <p className="font-sans text-sand-light/70 leading-relaxed mb-4">
              We offer private workshop bookings for birthdays, hen parties, wellness retreats,
              and corporate wellbeing events. You bring the people. We create the experience.
            </p>
            <p className="font-sans text-sand-light/70 leading-relaxed mb-10">
              Private events can be fully customised — from a 90-minute sound bath to a
              full-day multi-modality wellness immersion. Get in touch to discuss what your
              group needs.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3.5 border border-warm-white/30 text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-warm-white/10 transition-colors duration-300"
            >
              Enquire About Private Events
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Stay in the loop */}
      <section className="section-padding bg-sand/30">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-5">
              Stay in the loop
            </h2>
            <p className="font-sans text-charcoal-muted leading-relaxed mb-8">
              New workshop dates are announced on our Instagram first. Follow us to be the
              first to know — spaces fill quickly and we rarely offer waitlist spots.
            </p>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 font-sans text-sm uppercase tracking-[0.15em] text-charcoal hover:text-gold transition-colors duration-300 group/link border-b border-charcoal/20 hover:border-gold pb-0.5"
            >
              Follow @celestique.method
              <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
