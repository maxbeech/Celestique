'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';
import { siteConfig } from '@/lib/navigation';

const details = [
  {
    icon: '📚',
    title: 'Fantasy & Romance only',
    desc: 'We read what we love. Fantasy worlds, epic love stories, fictional men who have ruined our standards. That\'s the brief.',
  },
  {
    icon: '🗳️',
    title: 'You vote on every book',
    desc: 'Each month, members vote on the next read from a curated shortlist. This is your club — your voice shapes it.',
  },
  {
    icon: '✨',
    title: 'Limited to 20 members',
    desc: 'Intentionally small. Once 20 spots are gone, they\'re gone. The intimacy is the point.',
  },
  {
    icon: '🔒',
    title: 'Private online community',
    desc: 'Throughout the month, members are added to a private, spoiler-free space to chat, share theories, and connect as you read.',
  },
  {
    icon: '☕',
    title: 'Monthly in-person gathering',
    desc: 'A cosy afternoon at The Brass Monkey in Radlett. Tea or coffee and a pastry included. Bring your book.',
  },
  {
    icon: '🌿',
    title: 'More than a book club',
    desc: 'A community. A space to meet like-minded women. A space to romanticise your life and feel truly understood.',
  },
];

const firstEvent = {
  date: 'Sunday 22nd March',
  time: '3:00pm',
  location: 'The Brass Monkey, Radlett',
  includes: 'Tea or coffee and a pastry',
  notes:
    'Bring your own copy of the chosen book — Kindle, paperback, or hardback all welcome.',
};

export default function BookClubContent() {
  const [detailsRef, detailsInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <>
      <PageHero
        eyebrow="The Celestique Community"
        title="Main Character"
        titleItalic="Collective"
        subtitle="Welcome to your main character era. Fantasy, romance, and the kind of connection where you can giggle, gasp and kick your feet together."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'The Rituals', href: '/rituals' },
          { label: 'Main Character Collective', href: '/rituals/book-club' },
        ]}
      />

      {/* Hero statement */}
      <section className="section-padding bg-warm-white relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-accent-rose/10 blob opacity-50 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-6">
              The Concept
            </p>
            <blockquote className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight mb-8">
              "An exclusive, women-only book club for those of us who crave fantasy worlds,
              epic love stories, and the kind of connection where you can giggle, gasp and
              kick your feet together over fictional men who have absolutely ruined our standards."
            </blockquote>
            <p className="font-sans text-charcoal-muted leading-relaxed max-w-2xl mx-auto mb-10">
              This is more than a book club. It is a community. A space to meet like-minded women.
              A space to romanticise your life. A space to feel inspired, connected, and understood.
            </p>
            <a
              href={siteConfig.bookClubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3.5 bg-charcoal text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal-light transition-colors duration-300"
            >
              Reserve Your Spot
            </a>
          </FadeIn>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-pearl" ref={detailsRef}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={detailsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              How It Works
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
              Your club,
              <span className="italic font-light"> your way</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {details.map((detail, i) => (
              <motion.div
                key={detail.title}
                className="bg-warm-white rounded-2xl p-7 shadow-soft border border-sand/20"
                initial={{ opacity: 0, y: 30 }}
                animate={detailsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                <div className="text-2xl mb-4">{detail.icon}</div>
                <h3 className="font-serif text-xl text-charcoal mb-3">{detail.title}</h3>
                <p className="font-sans text-sm text-charcoal-muted leading-relaxed">{detail.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* First event */}
      <section className="section-padding bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent-rose/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <FadeIn>
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-dark mb-5">
                First Gathering
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-warm-white mb-8 leading-tight">
                Our first meeting
                <br />
                <span className="italic font-light">is waiting for you</span>
              </h2>
              <div className="space-y-5">
                {[
                  { label: 'Date', value: firstEvent.date },
                  { label: 'Time', value: firstEvent.time },
                  { label: 'Location', value: firstEvent.location },
                  { label: 'Included', value: firstEvent.includes },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="font-sans text-xs tracking-[0.2em] uppercase text-sand-dark w-20 flex-shrink-0 pt-0.5">
                      {item.label}
                    </span>
                    <span className="font-serif text-xl text-warm-white">{item.value}</span>
                  </div>
                ))}
              </div>
              <p className="font-sans text-sm text-sand-light/60 leading-relaxed mt-6">
                {firstEvent.notes}
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="glass-dark rounded-2xl p-8">
                <h3 className="font-serif text-2xl text-warm-white mb-4">
                  Spaces are extremely limited
                </h3>
                <p className="font-sans text-sand-light/70 leading-relaxed mb-4">
                  We are capped at 20 members. First come, first served. Once the spaces are gone,
                  they are gone. There is no waitlist for the initial cohort.
                </p>
                <p className="font-sans text-sand-light/70 leading-relaxed mb-8">
                  If this first event is a success — and we believe it will be — The Main
                  Character Collective will continue as a monthly gathering. The women who join
                  now become the founding members.
                </p>
                <a
                  href={siteConfig.bookClubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center px-8 py-3.5 bg-warm-white text-charcoal font-sans text-sm uppercase tracking-[0.2em] hover:bg-sand-light transition-colors duration-300 rounded-sm"
                >
                  Claim Your Spot
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* The vibe */}
      <section className="section-padding bg-warm-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-6">
              What to expect
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-8">
              More than pages on a page
            </h2>
            <div className="grid md:grid-cols-3 gap-8 text-left mb-12">
              {[
                {
                  title: 'Throughout the month',
                  desc: 'You will be added to our private, spoiler-free online space where you can chat, share thoughts, and connect with the other women as we read together. No spoilers. Just excitement, theories, and emotional spirals over fictional characters.',
                },
                {
                  title: 'The gathering',
                  desc: 'A warm, cosy afternoon in the art gallery at The Brass Monkey in Radlett. Tea or coffee, a pastry, and a table full of women who have been living in the same fictional world as you all month.',
                },
                {
                  title: 'The connection',
                  desc: 'The books are the beginning. The community is the point. You will leave with new friends, a shared language, and the particular glow that comes from an afternoon of being completely yourself.',
                },
              ].map((item) => (
                <div key={item.title}>
                  <h4 className="font-serif text-xl text-charcoal mb-3">{item.title}</h4>
                  <p className="font-sans text-sm text-charcoal-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <a
              href={siteConfig.bookClubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3.5 bg-charcoal text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal-light transition-colors duration-300"
            >
              Join the Main Character Collective
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
