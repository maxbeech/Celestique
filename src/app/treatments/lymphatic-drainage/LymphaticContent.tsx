'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';
import { siteConfig } from '@/lib/navigation';

const benefits = [
  {
    title: 'Reduces bloating & puffiness',
    description:
      'Visible reduction in abdominal bloating, facial puffiness, and water retention — often after a single session.',
  },
  {
    title: 'Post-surgery recovery',
    description:
      'Significantly accelerates healing after cosmetic procedures (rhinoplasty, liposuction, BBL, tummy tuck) and orthopaedic surgery by clearing surgical oedema.',
  },
  {
    title: 'Skin clarity & glow',
    description:
      'Improved lymphatic flow reduces congestion at the skin level, clearing breakouts, reducing dullness, and restoring a natural luminosity.',
  },
  {
    title: 'Detoxification support',
    description:
      'Your lymphatic system is responsible for removing metabolic waste, toxins, and pathogens. Drainage sessions actively support this process.',
  },
  {
    title: 'Hormonal balance',
    description:
      'Cyclical water retention tied to oestrogen and progesterone fluctuations responds exceptionally well to regular lymphatic drainage.',
  },
  {
    title: 'Immune system support',
    description:
      'The lymphatic system is central to immune function. Regular maintenance drainage helps your body respond to illness and inflammation more effectively.',
  },
];

const faqs = [
  {
    q: 'How many sessions will I need?',
    a: 'For general wellness maintenance, once a month is transformative. For post-surgery recovery, we recommend sessions every 2–3 days in the first two weeks, tapering as oedema resolves. For targeted goals like reducing chronic bloating, a course of 4–6 weekly sessions typically creates lasting change.',
  },
  {
    q: 'Is it painful?',
    a: 'Not at all. Manual Lymphatic Drainage uses intentionally light, rhythmic pressure — it is one of the gentlest forms of bodywork. Most clients fall asleep during sessions. You may feel a gentle tingling or warmth as lymph begins to move, and mild fatigue or a need to urinate more for 24 hours after (both signs that drainage is working).',
  },
  {
    q: 'How is it different from a regular massage?',
    a: 'Dramatically different. Regular massage works on muscle and fascia using deeper pressure. Lymphatic drainage works exclusively on the lymphatic system using feather-light pressure and specific directional movements. Applying deep massage pressure to lymphatic vessels can actually inhibit their function.',
  },
  {
    q: 'Who should avoid lymphatic drainage?',
    a: 'Active infection, acute inflammation, untreated cancer, congestive heart failure, and acute thrombosis (blood clots) are contraindications. We screen for all of these in your pre-treatment consultation. If you are unsure whether lymphatic drainage is appropriate for your specific situation, please contact us before booking.',
  },
  {
    q: 'Can I combine it with your other treatments?',
    a: 'Absolutely — and we recommend it. LED and infrared therapy used before lymphatic drainage dilates lymphatic vessels, making drainage significantly more effective. Combined sessions are available as part of our signature treatment packages.',
  },
];

export default function LymphaticContent() {
  const [faqRef, faqInView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Treatment"
        title="Lymphatic"
        titleItalic="Drainage"
        subtitle="Release what your body is holding. Restore the flow that makes everything work better."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Treatments', href: '/treatments' },
          { label: 'Lymphatic Drainage', href: '/treatments/lymphatic-drainage' },
        ]}
      />

      {/* What it is */}
      <section className="section-padding bg-warm-white relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-sand/20 blob opacity-40 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn direction="left">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="/media/photos/brand_illustration.jpg"
                  alt="Lymphatic drainage treatment at Celestique Method"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-charcoal/5" />
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-5">
                The Treatment
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
                Your body's silent
                <br />
                <span className="italic font-light">drainage system</span>
              </h2>
              <div className="space-y-4 font-sans text-charcoal-muted leading-relaxed">
                <p>
                  Your lymphatic system is the body's primary detoxification network — a vast web
                  of vessels, nodes, and ducts that filters fluid, removes waste, and maintains
                  immune function throughout every system in your body.
                </p>
                <p>
                  Unlike blood, lymph has no pump. It relies on movement, breathing, and physical
                  stimulation to keep flowing. In the modern world — characterised by sedentary
                  work, chronic stress, and processed food — lymphatic stagnation is extraordinarily
                  common. You experience it as persistent bloating, puffiness, fatigue, skin
                  congestion, and a body that feels heavy and disconnected.
                </p>
                <p>
                  Manual Lymphatic Drainage (MLD) uses precise, rhythmic, directional pressure
                  to stimulate lymphatic vessels close to the skin's surface. The technique
                  literally moves lymph along its natural pathways, accelerating a process that
                  the body struggles to do efficiently on its own.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-pearl">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              Why it works
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
              What lymphatic drainage
              <br />
              <span className="italic font-light">does for your body</span>
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <FadeIn key={benefit.title} delay={i * 0.1}>
                <div className="bg-warm-white rounded-2xl p-7 h-full shadow-soft border border-sand/20">
                  <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center mb-4">
                    <span className="w-2 h-2 rounded-full bg-gold" />
                  </div>
                  <h3 className="font-serif text-xl text-charcoal mb-3">{benefit.title}</h3>
                  <p className="font-sans text-sm text-charcoal-muted leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="section-padding bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/3 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-dark mb-4">
              The Experience
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-warm-white mb-6">
              What to expect
            </h2>
            <p className="font-sans text-sand-light/70 max-w-xl mx-auto leading-relaxed">
              From arrival to after-care — here is what a lymphatic drainage session
              at Celestique Method looks like.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-4 gap-1">
            {[
              {
                step: '01',
                title: 'Consultation',
                desc: 'We begin with a brief intake to understand your specific concerns, health history, and goals for the session.',
              },
              {
                step: '02',
                title: 'Preparation',
                desc: 'You\'ll relax on a comfortable treatment table in a warm, low-lit room. Sessions are performed clothed or with light draping — your comfort is the priority.',
              },
              {
                step: '03',
                title: 'Treatment',
                desc: 'Using gentle, rhythmic movements, we work systematically through the lymphatic pathways most relevant to your concerns. Most clients fall asleep.',
              },
              {
                step: '04',
                title: 'After-care',
                desc: 'You\'ll leave with specific after-care guidance. Drink plenty of water, rest if possible, and notice the effects over the following 24–48 hours.',
              },
            ].map((item, i) => (
              <FadeIn key={item.step} delay={i * 0.1}>
                <div className="glass-dark rounded-2xl p-7 h-full border-t-2 border-gold/30">
                  <span className="font-serif text-4xl text-gold/30 block mb-4">{item.step}</span>
                  <h3 className="font-serif text-xl text-warm-white mb-3">{item.title}</h3>
                  <p className="font-sans text-sm text-sand-light/60 leading-relaxed">{item.desc}</p>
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
              Common Questions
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
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-gold/10 blob pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
              Ready to restore
              <br />
              <span className="italic font-light">your flow?</span>
            </h2>
            <p className="font-sans text-charcoal-muted mb-10 leading-relaxed">
              Book your first lymphatic drainage session and feel the difference
              that specialised, intentional drainage can make.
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

