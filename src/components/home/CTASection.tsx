'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { siteConfig } from '@/lib/navigation';

export default function CTASection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="relative py-28 md:py-36 overflow-hidden bg-charcoal" ref={ref}>
      {/* Grain */}
      <div className="absolute inset-0 grain" />

      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent-rose/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.p
          className="font-sans text-xs tracking-[0.3em] uppercase text-sand-dark mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Begin Your Journey
        </motion.p>

        <motion.h2
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-warm-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Your body is waiting
          <br />
          <span className="italic font-light text-sand">to be heard</span>
        </motion.h2>

        <motion.p
          className="font-sans text-sand-dark max-w-lg mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Book a treatment and experience the Celestique Method for yourself.
          Every session is tailored to your unique needs and wellness goals.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 bg-warm-white text-charcoal font-sans text-sm uppercase tracking-[0.2em] hover:bg-sand-light transition-colors duration-300"
          >
            Book a Treatment
          </a>
          <a
            href={siteConfig.bookClubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 border border-warm-white/30 text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-warm-white/10 transition-colors duration-300"
          >
            Join the Collective
          </a>
        </motion.div>
      </div>
    </section>
  );
}
