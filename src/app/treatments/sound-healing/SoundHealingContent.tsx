'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';
import { siteConfig } from '@/lib/navigation';

const sciencePoints = [
  {
    icon: '∿',
    title: 'Brainwave entrainment',
    description:
      'The human brain naturally synchronises with rhythmic external stimuli. Singing bowl frequencies guide brainwaves from high-frequency beta (stress, active thinking) toward restorative alpha and theta states.',
  },
  {
    icon: '♡',
    title: 'Vagal nerve activation',
    description:
      'Low-frequency vibrations stimulate the vagus nerve — the body\'s primary parasympathetic regulator — triggering the "rest and digest" response and measurably reducing cortisol within minutes.',
  },
  {
    icon: '◎',
    title: 'Physical resonance',
    description:
      'Sound is not just experienced aurally. It travels through water-rich tissue as physical vibration, creating a full-body resonance that supports lymphatic movement and cellular repair.',
  },
  {
    icon: '✦',
    title: 'Emotional processing',
    description:
      'The theta brainwave state (4–8 Hz) is associated with profound relaxation, dream-like imagery, and access to subconscious emotional material — facilitating release that talk therapy cannot always reach.',
  },
];

const whatToExpect = [
  {
    step: '01',
    title: 'Arrival & grounding',
    desc: 'You\'ll be welcomed into a warm, low-lit, fragrance-free space. We take a few minutes to set intention and check in with where you are arriving from.',
  },
  {
    step: '02',
    title: 'Settling in',
    desc: 'You\'ll lie comfortably on a padded mat, covered with a warm blanket. Crystal bowls and instruments are arranged around you. There is nothing to do.',
  },
  {
    step: '03',
    title: 'The sound bath',
    desc: 'For 45–60 minutes, we play crystal singing bowls, tuning forks, and accompanying instruments. Your only role is to receive. Most people sleep.',
  },
  {
    step: '04',
    title: 'Integration',
    desc: 'We close with a period of silence before gently returning to waking awareness. You\'ll leave with grounding guidance to support the hours that follow.',
  },
];

const faqs = [
  {
    q: 'Do I need any experience with meditation or sound healing?',
    a: 'None at all. Sound healing works on a physiological level regardless of your experience with meditation or mindfulness. If you can lie down and allow sound to wash over you, you will benefit. Many clients tell us it\'s the first time they have genuinely switched off.',
  },
  {
    q: 'What does a sound bath feel like?',
    a: 'Different for everyone, and different each time. Common experiences include: tingling in the extremities, warmth spreading through the chest, spontaneous emotional release (tears are entirely normal and welcome), vivid colours or imagery behind closed eyes, or simply a profound and unusual stillness. Some people sleep deeply throughout.',
  },
  {
    q: 'How will I feel afterwards?',
    a: 'Most people leave feeling deeply calm, slightly spacious, and unusually present. Some experience a mild fatigue — a sign that the nervous system has processed something significant. We recommend scheduling sound healing for a time when you can rest afterwards, or at minimum move slowly and intentionally.',
  },
  {
    q: 'Is it suitable if I have anxiety or trauma?',
    a: 'Sound healing can be profoundly supportive for anxiety and trauma recovery, and is used in clinical settings alongside therapeutic modalities. However, if you have a significant trauma history, we recommend letting us know in advance so we can tailor the session appropriately and ensure you have support if needed.',
  },
  {
    q: 'Can I combine sound healing with other Celestique treatments?',
    a: 'Yes, and it is particularly powerful when combined with lymphatic drainage. Sound vibrations assist lymphatic movement at a physical level, and the deep relaxation state achieved during sound healing enhances the effectiveness of manual drainage immediately following.',
  },
];

export default function SoundHealingContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [sciRef, sciInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [faqRef, faqInView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <>
      <PageHero
        eyebrow="Treatment"
        title="Sound"
        titleItalic="Healing"
        subtitle="Your nervous system is asking for stillness. Let sound do what words cannot."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Treatments', href: '/treatments' },
          { label: 'Sound Healing', href: '/treatments/sound-healing' },
        ]}
      />

      {/* What it is */}
      <section className="section-padding bg-warm-white relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-accent-rose/10 blob opacity-50 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn direction="left">
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-5">
                The Treatment
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
                More than
                <br />
                <span className="italic font-light">relaxation</span>
              </h2>
              <div className="space-y-4 font-sans text-charcoal-muted leading-relaxed">
                <p>
                  Sound healing works at the intersection of physics and physiology. When crystal
                  singing bowls are played in close proximity to the body, they produce not just
                  audible sound but physical vibration — a resonance that travels through tissue,
                  fluid, and bone.
                </p>
                <p>
                  At a neurological level, these frequencies entrain the brain's electrical activity
                  from the high-frequency beta state associated with stress and active cognition
                  toward the slow, restorative alpha and theta frequencies associated with deep
                  meditation, dreaming, and healing.
                </p>
                <p>
                  The vagus nerve — running from brainstem through throat, heart, and abdomen —
                  is particularly responsive to low-frequency vibration. Its activation triggers
                  the parasympathetic response: heart rate slows, digestion activates, cortisol
                  drops, and the body shifts from "survive" to "restore."
                </p>
                <p>
                  At Celestique Method, our sound healing sessions are designed as complete
                  neurological resets. For women carrying chronic stress, anxiety, or the weight
                  of simply being too much for too long — this is where you put it down.
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="/media/photos/studio.jpg"
                  alt="Sound healing session at Celestique Method"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Quote overlay */}
                <div className="absolute bottom-6 left-6 right-6 glass rounded-xl p-5">
                  <p className="font-serif text-xl text-charcoal italic leading-snug">
                    "When you lie in a sound bath, your nervous system exhales."
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* The science */}
      <section className="section-padding bg-charcoal relative overflow-hidden" ref={sciRef}>
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-accent-rose/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={sciInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-dark mb-4">
              The Science
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-warm-white mb-6">
              Why it works:
              <br />
              <span className="italic font-light">the neuroscience</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {sciencePoints.map((point, i) => (
              <motion.div
                key={point.title}
                className="glass-dark rounded-2xl p-8"
                initial={{ opacity: 0, y: 30 }}
                animate={sciInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <div className="text-3xl text-gold mb-5">{point.icon}</div>
                <h3 className="font-serif text-xl text-warm-white mb-3">{point.title}</h3>
                <p className="font-sans text-sm text-sand-light/65 leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="section-padding bg-pearl">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              The Experience
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-6">
              What happens in a session
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-4 gap-6">
            {whatToExpect.map((item, i) => (
              <FadeIn key={item.step} delay={i * 0.1}>
                <div className="bg-warm-white rounded-2xl p-7 h-full shadow-soft">
                  <span className="font-serif text-4xl text-charcoal-muted/20 block mb-4">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-xl text-charcoal mb-3">{item.title}</h3>
                  <p className="font-sans text-sm text-charcoal-muted leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Sound bath preview CTA */}
      <section className="section-padding bg-warm-white">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn className="text-center">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              A Taste of Stillness
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-5">
              Hear what awaits you
            </h2>
            <p className="font-sans text-charcoal-muted mb-8 leading-relaxed max-w-xl mx-auto">
              Close your eyes. This two-minute sound bath preview gives you a sense of what
              a full session feels like — a glimpse of the stillness your nervous system is craving.
            </p>
            {/* Audio player placeholder — replace src with real audio file */}
            <div className="bg-pearl rounded-2xl p-8 border border-sand/40">
              <div className="flex items-center gap-5 mb-4">
                <div className="w-14 h-14 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold text-2xl">♪</span>
                </div>
                <div className="text-left">
                  <p className="font-serif text-lg text-charcoal">Mini Sound Bath Preview</p>
                  <p className="font-sans text-xs text-charcoal-muted">2 min · Crystal singing bowls</p>
                </div>
              </div>
              <p className="font-sans text-xs text-charcoal-muted/60 italic text-center">
                Full audio coming soon — contact us for a personal preview session.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-pearl" ref={faqRef}>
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
                className="border border-sand/40 rounded-xl overflow-hidden bg-warm-white"
                initial={{ opacity: 0, y: 20 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-7 py-5 flex items-center justify-between gap-4 hover:bg-pearl/80 transition-colors duration-200"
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
      <section className="py-24 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-accent-rose/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-serif text-4xl md:text-5xl text-warm-white mb-6 leading-tight">
              Let go of what
              <br />
              <span className="italic font-light">you've been carrying</span>
            </h2>
            <p className="font-sans text-sand-light/70 mb-10 leading-relaxed">
              Book a sound healing session and experience what it genuinely feels like
              to arrive back in your body.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-warm-white text-charcoal font-sans text-sm uppercase tracking-[0.2em] hover:bg-sand-light transition-colors duration-300"
              >
                Book a Session
              </a>
              <Link
                href="/rituals/workshops"
                className="px-8 py-3.5 border border-warm-white/30 text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-warm-white/10 transition-colors duration-300"
              >
                Group Sound Baths
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
