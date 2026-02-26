'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';
import { siteConfig } from '@/lib/navigation';

const pillars = [
  {
    id: 'lymph',
    number: '01',
    title: 'Lymphatic Flow',
    subtitle: 'Physical Drainage',
    color: 'bg-sand/30',
    accentColor: 'border-gold',
    description:
      'The lymphatic system is your body\'s primary detox network — responsible for removing waste, toxins, and excess fluid from every cell. Unlike blood, lymph has no pump. It relies on movement, breath, and specialised techniques to keep flowing. When it stagnates, you feel it everywhere: puffiness, fatigue, congestion, and a body that feels heavy and disconnected.',
    benefit1: 'Reduces bloating and water retention',
    benefit2: 'Supports post-surgery recovery',
    benefit3: 'Clears skin congestion and inflammation',
    benefit4: 'Restores energy and mental clarity',
    href: '/treatments/lymphatic-drainage',
    linkText: 'Explore Lymphatic Drainage',
  },
  {
    id: 'sound',
    number: '02',
    title: 'Sound Resonance',
    subtitle: 'Energetic Healing',
    color: 'bg-accent-rose/20',
    accentColor: 'border-accent-rose',
    description:
      'Sound healing works at the intersection of physics and physiology. The specific frequencies produced by crystal singing bowls entrain brainwaves from the high-stress beta state toward the restorative alpha and theta states. Vibrations travel through tissue and activate the vagus nerve — the body\'s primary parasympathetic regulator — inducing a measurable reduction in cortisol and a profound sense of systemic calm.',
    benefit1: 'Calms the nervous system within minutes',
    benefit2: 'Reduces cortisol and anxiety',
    benefit3: 'Promotes deep, restorative sleep',
    benefit4: 'Facilitates emotional release and processing',
    href: '/treatments/sound-healing',
    linkText: 'Explore Sound Healing',
  },
  {
    id: 'light',
    number: '03',
    title: 'Light Therapy',
    subtitle: 'Cellular Regeneration',
    color: 'bg-gold/10',
    accentColor: 'border-gold',
    description:
      'Specific wavelengths of LED and near-infrared light penetrate the skin to stimulate cellular energy production, reduce inflammation, accelerate tissue repair, and promote collagen synthesis. First discovered by NASA in the 1990s and now supported by hundreds of peer-reviewed studies, photobiomodulation is one of the most evidence-based modalities in modern wellness — and one of the most immediately visible in its results.',
    benefit1: 'Stimulates collagen and skin renewal',
    benefit2: 'Reduces inflammation at a cellular level',
    benefit3: 'Accelerates healing from injury or surgery',
    benefit4: 'Improves skin texture, tone, and radiance',
    href: '/treatments/led-infrared',
    linkText: 'Explore LED & Infrared Therapy',
  },
];

const synergies = [
  {
    from: 'Infrared',
    to: 'Lymphatic Drainage',
    description:
      'Infrared warmth dilates lymphatic vessels before drainage, making the subsequent manual work significantly more effective. Fluid moves more freely, and results are more immediate.',
  },
  {
    from: 'Sound Healing',
    to: 'Lymphatic Flow',
    description:
      'Deep sound vibrations create physical resonance in soft tissue that augments manual drainage techniques, activating lymphatic pathways that are harder to reach through touch alone.',
  },
  {
    from: 'All Three',
    to: 'Whole-Body Reset',
    description:
      'When combined intentionally as a full Celestique Method ritual, the three modalities create a synergistic cascade: the body drains physically, calms energetically, and heals at a cellular level simultaneously.',
  },
];

function PillarCard({
  pillar,
  index,
  isActive,
  onClick,
}: {
  pillar: (typeof pillars)[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        onClick={onClick}
        className={`w-full text-left border-l-4 transition-all duration-500 rounded-r-2xl overflow-hidden group ${
          isActive ? `${pillar.accentColor} ${pillar.color}` : 'border-sand/40 hover:border-sand'
        }`}
      >
        <div className="px-7 py-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <span className="font-serif text-3xl text-charcoal-muted/30">{pillar.number}</span>
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold mt-2 mb-1">
                {pillar.subtitle}
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-charcoal">{pillar.title}</h3>
            </div>
            <span
              className={`mt-3 text-charcoal-muted transition-transform duration-300 ${
                isActive ? 'rotate-45' : 'group-hover:translate-y-0.5'
              }`}
            >
              +
            </span>
          </div>

          <motion.div
            initial={false}
            animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-5 pb-2">
              <p className="font-sans text-sm text-charcoal-muted leading-relaxed mb-5">
                {pillar.description}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {[pillar.benefit1, pillar.benefit2, pillar.benefit3, pillar.benefit4].map((b) => (
                  <li key={b} className="flex items-start gap-2 font-sans text-sm text-charcoal">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href={pillar.href}
                className="inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.15em] text-gold hover:text-charcoal transition-colors duration-300 group/link"
              >
                {pillar.linkText}
                <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </button>
    </motion.div>
  );
}

export default function MethodContent() {
  const [activePillar, setActivePillar] = useState<string>('lymph');
  const [synRef, synInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <>
      <PageHero
        eyebrow="Our Philosophy"
        title="The Celestique"
        titleItalic="Method"
        subtitle="A three-pillar approach to holistic wellness that works with your body's natural intelligence — not against it."
      />

      {/* Philosophy intro */}
      <section className="section-padding bg-warm-white relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-sand/20 blob opacity-40 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn direction="left">
              <div className="relative">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Image
                    src="/media/photos/studio.jpg"
                    alt="Celestique Method studio"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                {/* Glass card overlay */}
                <div className="absolute -bottom-6 -right-6 glass rounded-xl p-6 max-w-[240px] shadow-glass">
                  <p className="font-serif text-2xl text-charcoal mb-1">Holistic</p>
                  <p className="font-sans text-xs text-charcoal-muted leading-relaxed">
                    Body, energy, and cellular health — treated as one.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div className="lg:pt-10">
                <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-5">
                  Why it works
                </p>
                <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
                  Everything is
                  <br />
                  <span className="italic font-light">connected</span>
                </h2>
                <div className="space-y-4 font-sans text-charcoal-muted leading-relaxed">
                  <p>
                    Most wellness approaches treat the body as a collection of separate systems.
                    A massage for muscle tension. A supplement for energy. A facial for skin. The
                    Celestique Method starts from a different premise: that physical, energetic,
                    and cellular health are deeply interconnected — and that lasting transformation
                    requires addressing all three.
                  </p>
                  <p>
                    We combine three evidence-informed modalities — manual lymphatic drainage,
                    sound healing, and LED/infrared light therapy — in sequences designed to
                    amplify each other's effects. The result is not three separate treatments
                    added together. It is a genuinely new whole.
                  </p>
                  <p>
                    Every session at Celestique Method is tailored to your body, your history,
                    and your goals. We begin with a thorough consultation and work with you to
                    design a programme that evolves as you do.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* The three pillars */}
      <section className="section-padding bg-pearl relative">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              The Three Pillars
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6">
              How the method works
            </h2>
            <p className="font-sans text-charcoal-muted max-w-xl mx-auto leading-relaxed">
              Each pillar stands alone as a powerful treatment. Combined, they create a
              synergistic system that no single modality can replicate.
            </p>
          </FadeIn>

          <div className="space-y-4">
            {pillars.map((pillar, i) => (
              <PillarCard
                key={pillar.id}
                pillar={pillar}
                index={i}
                isActive={activePillar === pillar.id}
                onClick={() =>
                  setActivePillar((prev) => (prev === pillar.id ? '' : pillar.id))
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Synergy section */}
      <section className="section-padding bg-charcoal relative overflow-hidden" ref={synRef}>
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/3 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={synInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-dark mb-4">
              The Synergy
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-warm-white mb-6">
              More than the
              <span className="italic font-light"> sum of its parts</span>
            </h2>
            <p className="font-sans text-sand-dark max-w-xl mx-auto leading-relaxed">
              The real power of the Celestique Method emerges when treatments are combined.
              Each modality prepares your body for the next.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {synergies.map((syn, i) => (
              <motion.div
                key={syn.from}
                className="glass-dark rounded-2xl p-8"
                initial={{ opacity: 0, y: 30 }}
                animate={synInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <div className="mb-5">
                  <span className="font-sans text-xs tracking-[0.2em] uppercase text-gold">
                    {syn.from}
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="h-px flex-1 bg-sand-dark/20" />
                    <span className="text-sand-dark/40 text-xs">→</span>
                    <span className="font-sans text-xs tracking-[0.1em] text-sand-dark/60">
                      {syn.to}
                    </span>
                  </div>
                </div>
                <p className="font-sans text-sm text-sand-light/70 leading-relaxed">
                  {syn.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="section-padding bg-warm-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-5">
                Our Values
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-8 leading-tight">
                Treatments designed
                <br />
                <span className="italic font-light">around you</span>
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: 'Non-invasive, always',
                    desc: 'Every treatment at Celestique Method works with your body\'s natural processes — never against them. No needles, no chemicals, no downtime.',
                  },
                  {
                    title: 'Evidence-informed',
                    desc: 'We ground our practice in physiological research without dismissing the wisdom of energetic healing traditions. Both have their place here.',
                  },
                  {
                    title: 'Deeply personal',
                    desc: 'No two sessions are identical. We begin every relationship with a thorough consultation and adapt every session to what your body is asking for that day.',
                  },
                  {
                    title: 'For the whole woman',
                    desc: 'We work with the physical body, the nervous system, and the emotional landscape — because all three are always present in the treatment room.',
                  },
                ].map((value) => (
                  <div key={value.title} className="flex gap-5">
                    <div className="flex-shrink-0 w-1 bg-gold/40 rounded-full" />
                    <div>
                      <h4 className="font-serif text-xl text-charcoal mb-1.5">{value.title}</h4>
                      <p className="font-sans text-sm text-charcoal-muted leading-relaxed">{value.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="/media/photos/brand_illustration.jpg"
                  alt="Celestique Method values"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-sand/30 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-gold/10 blob pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-5">
              Ready to begin?
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
              Experience the method
              <br />
              <span className="italic font-light">for yourself</span>
            </h2>
            <p className="font-sans text-charcoal-muted mb-10 leading-relaxed">
              Book a consultation and we will recommend the treatment combination
              that is right for your body and your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-charcoal text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal-light transition-colors duration-300"
              >
                Book a Treatment
              </a>
              <Link
                href="/treatments"
                className="px-8 py-3.5 border border-charcoal/30 text-charcoal font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal/5 transition-colors duration-300"
              >
                Explore Treatments
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
