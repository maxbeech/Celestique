'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import Image from 'next/image';

const services = [
  {
    title: 'Lymphatic Drainage',
    tagline: 'Release. Detox. Deflate.',
    description:
      'Targeted manual techniques that stimulate your lymphatic system to reduce bloating, support detoxification, and restore your body\'s natural flow. Ideal for post-surgery recovery, chronic inflammation, and overall wellness.',
    href: '/treatments/lymphatic-drainage',
    image: '/media/photos/brand_illustration.jpg',
  },
  {
    title: 'Sound Healing',
    tagline: 'Vibrate. Reset. Surrender.',
    description:
      'Immersive sound bath sessions using crystal singing bowls and therapeutic frequencies that calm your nervous system, reduce cortisol, and guide you into a state of deep restoration.',
    href: '/treatments/sound-healing',
    image: '/media/photos/studio.jpg',
  },
  {
    title: 'LED & Infrared Therapy',
    tagline: 'Illuminate. Heal. Glow.',
    description:
      'Advanced light wavelengths that penetrate deep into your skin to reduce inflammation, promote collagen production, improve acne, and accelerate your body\'s natural healing processes.',
    href: '/treatments/led-infrared',
    image: '/media/photos/brand_illustration.jpg',
  },
];

export default function ServicesSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="section-padding bg-pearl relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
            Our Treatments
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6">
            The Services
          </h2>
          <p className="font-sans text-charcoal-muted max-w-xl mx-auto leading-relaxed">
            Each treatment is designed to work individually or as part of a combined ritual
            for deeper, lasting transformation.
          </p>
        </motion.div>

        <div className="space-y-20 md:space-y-28">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className={`grid md:grid-cols-2 gap-8 md:gap-14 items-center ${
                i % 2 === 1 ? 'md:direction-rtl' : ''
              }`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.2 }}
            >
              <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-charcoal/5 transition-colors duration-500" />
                </div>
              </div>

              <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-3">
                  {service.tagline}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
                  {service.title}
                </h3>
                <p className="font-sans text-charcoal-muted leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.15em] text-charcoal hover:text-gold transition-colors duration-300 group/link"
                >
                  Learn More
                  <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
