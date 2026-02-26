'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';
import { siteConfig } from '@/lib/navigation';

const wavelengths = [
  {
    range: '630–660nm',
    type: 'Red Light',
    color: 'from-red-200/30 to-orange-100/20',
    borderColor: 'border-red-300/40',
    targets: 'Skin surface (1–2mm penetration)',
    benefits: [
      'Stimulates fibroblasts to produce collagen and elastin',
      'Reduces inflammatory markers in acne and rosacea',
      'Improves skin texture, tone, and luminosity',
      'Supports post-procedure skin repair',
    ],
    ideal: 'Skin concerns, anti-ageing, acne, rosacea, post-facial recovery',
  },
  {
    range: '700–1100nm',
    type: 'Near-Infrared',
    color: 'from-purple-100/20 to-indigo-100/20',
    borderColor: 'border-purple-200/40',
    targets: 'Deep tissue (5–10mm penetration)',
    benefits: [
      'Stimulates mitochondrial energy production',
      'Reduces deep muscular and joint inflammation',
      'Accelerates post-surgical and injury healing',
      'Dilates lymphatic vessels — enhancing drainage effectiveness',
    ],
    ideal: 'Muscle tension, post-surgery recovery, joint pain, lymphatic drainage preparation',
  },
];

const conditions = [
  'Acne-prone and inflamed skin',
  'Rosacea and skin sensitivity',
  'Fine lines and skin ageing',
  'Post-cosmetic surgery recovery',
  'Sports injuries and muscle soreness',
  'Chronic joint inflammation',
  'Slow post-injury healing',
  'Preparation for lymphatic drainage',
];

const faqs = [
  {
    q: 'Is LED and infrared therapy safe?',
    a: 'Yes — when used correctly, it is one of the safest treatments in aesthetic and therapeutic medicine. Unlike UV, LED and near-infrared wavelengths do not damage DNA. The only contraindications are active cancer, pregnancy, epilepsy triggered by light, and certain photosensitising medications — all of which we screen for in your pre-treatment consultation.',
  },
  {
    q: 'How many sessions until I see results?',
    a: 'Many clients notice improvements in skin texture and radiance after 2–3 sessions. For acne, rosacea, or deeper tissue concerns, a course of 6–8 sessions over 3–4 weeks typically produces the most significant results. Monthly maintenance sessions thereafter preserve the benefits.',
  },
  {
    q: 'Why do you combine it with lymphatic drainage?',
    a: 'Infrared light dilates lymphatic vessels and reduces tissue resistance before manual drainage begins. This makes the subsequent lymphatic work significantly more effective — lymph moves more freely, oedema clears faster, and results are more immediate and visible. It is one of the defining features of the Celestique Method approach.',
  },
  {
    q: 'Does it hurt?',
    a: 'Not at all. During treatment you may feel a gentle warmth. Many clients find it deeply relaxing — particularly the infrared component, which feels similar to gentle heat. Most people feel refreshed and slightly energised afterwards.',
  },
  {
    q: 'What should I avoid before and after?',
    a: 'Avoid retinol or AHA/BHA products for 24 hours before and after red light facial treatments. Avoid direct sun exposure on treated skin for 24 hours. Stay well hydrated to support the cellular processes the light stimulates.',
  },
];

export default function LEDContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [waveRef, waveInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [faqRef, faqInView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <>
      <PageHero
        eyebrow="Treatment"
        title="LED & Infrared"
        titleItalic="Therapy"
        subtitle="The science of healing light: specific wavelengths that work at a cellular level to reduce inflammation, stimulate collagen, and accelerate your body's natural repair."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Treatments', href: '/treatments' },
          { label: 'LED & Infrared', href: '/treatments/led-infrared' },
        ]}
      />

      {/* What it is */}
      <section className="section-padding bg-warm-white relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-gold/10 blob opacity-40 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn direction="right" delay={0.2}>
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-5">
                The Science
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
                Light as
                <br />
                <span className="italic font-light">medicine</span>
              </h2>
              <div className="space-y-4 font-sans text-charcoal-muted leading-relaxed">
                <p>
                  Photobiomodulation — the clinical term for what we call LED and infrared therapy —
                  has been studied rigorously since NASA discovered in the 1990s that specific
                  wavelengths accelerated wound healing in astronauts during long-duration
                  spaceflight.
                </p>
                <p>
                  The mechanism is elegantly simple: certain wavelengths of light are absorbed by
                  cytochrome c oxidase, a protein in the mitochondrial membrane responsible for
                  cellular energy production. When stimulated, mitochondria produce more ATP (the
                  cell's primary energy currency), reducing oxidative stress and initiating
                  repair cascades throughout the cell.
                </p>
                <p>
                  The results are measurable, reproducible, and increasingly well-documented:
                  reduced inflammation, accelerated healing, improved collagen synthesis, and
                  enhanced circulation — all without drugs, needles, or downtime.
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="left">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="/media/photos/brand_illustration.jpg"
                  alt="LED and infrared light therapy at Celestique Method"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent" />
                {/* NASA note */}
                <div className="absolute bottom-6 left-6 right-6 glass rounded-xl p-5">
                  <p className="font-sans text-xs text-charcoal-muted leading-relaxed">
                    Originally developed by NASA for wound healing in space, now supported by
                    hundreds of peer-reviewed studies.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Wavelength breakdown */}
      <section className="section-padding bg-pearl" ref={waveRef}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={waveInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              The Wavelengths
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
              Different light,
              <br />
              <span className="italic font-light">different depths</span>
            </h2>
            <p className="font-sans text-charcoal-muted max-w-xl mx-auto leading-relaxed">
              We use two primary wavelength ranges — red light for skin, and near-infrared for
              deep tissue — each with distinct mechanisms and applications.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {wavelengths.map((wave, i) => (
              <motion.div
                key={wave.type}
                className={`bg-warm-white rounded-2xl p-8 border ${wave.borderColor} shadow-soft`}
                initial={{ opacity: 0, y: 30 }}
                animate={waveInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.2 }}
              >
                <div className={`inline-block bg-gradient-to-br ${wave.color} rounded-lg px-4 py-2 mb-5`}>
                  <span className="font-sans text-xs tracking-[0.15em] uppercase text-charcoal">
                    {wave.range} — {wave.type}
                  </span>
                </div>

                <p className="font-sans text-xs text-gold uppercase tracking-[0.1em] mb-2">
                  Penetration
                </p>
                <p className="font-serif text-lg text-charcoal mb-5">{wave.targets}</p>

                <h4 className="font-sans text-xs text-charcoal-muted uppercase tracking-[0.15em] mb-3">
                  Benefits
                </h4>
                <ul className="space-y-2 mb-6">
                  {wave.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 font-sans text-sm text-charcoal">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="border-t border-sand/40 pt-5">
                  <p className="font-sans text-xs text-charcoal-muted uppercase tracking-[0.1em] mb-1">
                    Ideal for
                  </p>
                  <p className="font-sans text-sm text-charcoal-muted">{wave.ideal}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions treated */}
      <section className="section-padding bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/3 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-14">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-dark mb-4">
              Suitable For
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-warm-white mb-6">
              Common conditions we treat
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {conditions.map((condition, i) => (
              <FadeIn key={condition} delay={i * 0.07}>
                <div className="glass-dark rounded-xl px-5 py-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                    <span className="font-sans text-sm text-sand-light/80">{condition}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-warm-white" ref={faqRef}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              Questions
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal">
              Everything you need to know
            </h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                className="border border-sand/40 rounded-xl overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-7 py-5 flex items-center justify-between gap-4 hover:bg-pearl/50 transition-colors duration-200"
                >
                  <span className="font-serif text-lg text-charcoal">{faq.q}</span>
                  <span
                    className={`text-gold text-xl flex-shrink-0 transition-transform duration-300 ${
                      openFaq === i ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-7 pb-6">
                    <p className="font-sans text-sm text-charcoal-muted leading-relaxed">{faq.a}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-sand/30 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-gold/10 blob pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
              Let your skin
              <br />
              <span className="italic font-light">speak for itself</span>
            </h2>
            <p className="font-sans text-charcoal-muted mb-10 leading-relaxed">
              Book your first LED and infrared session and experience healing light therapy
              in Radlett, Hertfordshire.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-charcoal text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal-light transition-colors duration-300"
              >
                Book Now
              </a>
              <Link
                href="/treatments"
                className="px-8 py-3.5 border border-charcoal/30 text-charcoal font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal/5 transition-colors duration-300"
              >
                All Treatments
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
