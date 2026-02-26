'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';
import { siteConfig } from '@/lib/navigation';

const treatments = [
  {
    title: 'Lymphatic Drainage',
    tagline: 'Release. Detox. Deflate.',
    description:
      'Targeted manual techniques that stimulate your lymphatic system to reduce bloating, support detoxification, and restore your body\'s natural fluid balance. Ideal for post-surgery recovery, chronic inflammation, hormonal water retention, and overall systemic wellness.',
    details: [
      'Visible reduction in bloating after one session',
      'Ideal for post-cosmetic surgery recovery',
      'Supports hormonal balance and detox',
      'Reduces puffiness around face and abdomen',
    ],
    href: '/treatments/lymphatic-drainage',
    image: '/media/photos/brand_illustration.jpg',
    number: '01',
  },
  {
    title: 'Sound Healing',
    tagline: 'Vibrate. Reset. Surrender.',
    description:
      'Immersive sound bath sessions using crystal singing bowls and therapeutic frequencies that entrain brainwaves into deep relaxation, activate the vagus nerve, reduce cortisol, and guide your nervous system into a state of genuine restoration. Equal parts science and ancient wisdom.',
    details: [
      'Deep nervous system reset in 60 minutes',
      'Measurably reduces stress and anxiety',
      'Promotes restorative sleep patterns',
      'Facilitates emotional processing',
    ],
    href: '/treatments/sound-healing',
    image: '/media/photos/studio.jpg',
    number: '02',
  },
  {
    title: 'LED & Infrared Therapy',
    tagline: 'Illuminate. Heal. Glow.',
    description:
      'Advanced photobiomodulation therapy using red light and near-infrared wavelengths to penetrate deep into skin and tissue, stimulating collagen production, reducing inflammation, accelerating cellular repair, and promoting a natural, sustained glow from within.',
    details: [
      'Stimulates collagen production and skin renewal',
      'Reduces inflammation and redness',
      'Accelerates post-surgery and injury recovery',
      'Enhances effectiveness of lymphatic drainage',
    ],
    href: '/treatments/led-infrared',
    image: '/media/photos/brand_illustration.jpg',
    number: '03',
  },
];

const packages = [
  {
    name: 'The Reset',
    description: 'A single signature session combining all three modalities for a complete body reset.',
    includes: 'Lymphatic drainage + infrared warmth + sound healing integration',
  },
  {
    name: 'The Ritual',
    description: 'A course of 4 sessions designed to create lasting change at a physiological level.',
    includes: 'Customised treatment plan across 4 weeks with progress check-ins',
  },
  {
    name: 'The Transformation',
    description: 'Our most comprehensive offering — a 3-month commitment to deep, sustained wellness.',
    includes: 'Monthly planning sessions + treatment course + home ritual guidance',
  },
];

export default function TreatmentsContent() {
  const [packagesRef, packagesInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <>
      <PageHero
        eyebrow="Holistic Treatments"
        title="Every treatment"
        titleItalic="intentionally designed"
        subtitle="Three modalities, one purpose: to help you feel entirely at home in your body again."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Treatments', href: '/treatments' }]}
      />

      {/* Treatments list */}
      <section className="section-padding bg-warm-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="space-y-24 md:space-y-32">
            {treatments.map((treatment, i) => (
              <FadeIn key={treatment.title} delay={0}>
                <div
                  className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
                    i % 2 === 1 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
                      <Image
                        src={treatment.image}
                        alt={treatment.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-charcoal/5 transition-colors duration-500" />
                      {/* Number badge */}
                      <div className="absolute top-5 left-5 glass rounded-lg px-3 py-2">
                        <span className="font-serif text-2xl text-charcoal-muted/50">{treatment.number}</span>
                      </div>
                    </div>
                  </div>

                  <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                    <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-3">
                      {treatment.tagline}
                    </p>
                    <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal mb-5">
                      {treatment.title}
                    </h2>
                    <p className="font-sans text-charcoal-muted leading-relaxed mb-6">
                      {treatment.description}
                    </p>

                    <ul className="space-y-2.5 mb-8">
                      {treatment.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3 font-sans text-sm text-charcoal">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={treatment.href}
                      className="inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.15em] text-charcoal hover:text-gold transition-colors duration-300 group/link border-b border-charcoal/20 hover:border-gold pb-0.5"
                    >
                      Learn more
                      <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Combined packages */}
      <section className="section-padding bg-pearl relative overflow-hidden" ref={packagesRef}>
        <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-sand/30 blob opacity-40 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={packagesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              Treatment Packages
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
              Combined for deeper results
            </h2>
            <p className="font-sans text-charcoal-muted max-w-xl mx-auto leading-relaxed">
              Our signature packages are designed around the synergy between treatments.
              When combined intelligently, results are exponentially more powerful.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                className="bg-warm-white rounded-2xl p-8 shadow-soft border border-sand/30"
                initial={{ opacity: 0, y: 30 }}
                animate={packagesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <h3 className="font-serif text-2xl text-charcoal mb-3">{pkg.name}</h3>
                <p className="font-sans text-sm text-charcoal-muted leading-relaxed mb-5">
                  {pkg.description}
                </p>
                <div className="border-t border-sand/40 pt-5">
                  <p className="font-sans text-xs tracking-[0.1em] uppercase text-gold mb-1">
                    Includes
                  </p>
                  <p className="font-sans text-sm text-charcoal-muted">{pkg.includes}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={packagesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3.5 bg-charcoal text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal-light transition-colors duration-300"
            >
              Book Your First Session
            </a>
          </motion.div>
        </div>
      </section>

      {/* Pre-treatment info */}
      <section className="section-padding bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-dark mb-5">
              Before You Arrive
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-warm-white mb-6">
              Every session begins with a consultation
            </h2>
            <p className="font-sans text-sand-light/70 leading-relaxed mb-4">
              We take time to understand your wellness history, current concerns, and goals before
              we design your treatment. This isn't a template service — it's a deeply personal one.
            </p>
            <p className="font-sans text-sand-light/70 leading-relaxed mb-10">
              For your first appointment, please arrive having eaten lightly, drunk plenty of water,
              and worn comfortable clothing. We recommend avoiding alcohol for 24 hours before
              and after treatment.
            </p>
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3.5 border border-warm-white/30 text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-warm-white/10 transition-colors duration-300"
            >
              Book a Consultation
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
