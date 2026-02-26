'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

const pillars = [
  {
    title: 'Lymphatic Flow',
    description:
      'Specialised manual drainage techniques that reduce bloating, support detoxification, and restore your body\'s natural fluid balance.',
    icon: '01',
  },
  {
    title: 'Sound Resonance',
    description:
      'Therapeutic sound frequencies from singing bowls and tuning forks that calm the nervous system and promote deep cellular healing.',
    icon: '02',
  },
  {
    title: 'Light Therapy',
    description:
      'LED and infrared wavelengths that penetrate the skin to reduce inflammation, accelerate healing, and rejuvenate from within.',
    icon: '03',
  },
];

export default function MethodSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="the-method" className="section-padding relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-sand/30 blob opacity-50" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
            Our Philosophy
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6">
            The Celestique Method
          </h2>
          <p className="font-sans text-charcoal-muted max-w-2xl mx-auto leading-relaxed">
            A holistic approach that weaves together physical drainage, sound vibration,
            and therapeutic light to help you reconnect with your body and reclaim your energy.
          </p>
        </motion.div>

        {/* Image + pillars layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/media/photos/studio.jpg"
                alt="Celestique Method studio space"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating glass card */}
            <motion.div
              className="absolute -bottom-6 -right-6 md:right-6 glass rounded-xl p-5 max-w-[220px] shadow-glass"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <p className="font-serif text-2xl text-charcoal mb-1">Holistic</p>
              <p className="font-sans text-xs text-charcoal-muted leading-relaxed">
                Where physical meets energetic healing
              </p>
            </motion.div>
          </motion.div>

          <div className="space-y-8">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                className="flex gap-5"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-sand/50 flex items-center justify-center">
                  <span className="font-serif text-lg text-charcoal-muted">{pillar.icon}</span>
                </div>
                <div>
                  <h3 className="font-serif text-xl md:text-2xl text-charcoal mb-2">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-sm text-charcoal-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
