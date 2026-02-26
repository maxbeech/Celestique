'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const socialVideos = [
  '/media/videos/social_videos/celestique.method_1742659500_3594010935538313080_63399297172_15.mp4',
  '/media/videos/social_videos/celestique.method_1743524100_3601264050838853841_63399297172_13.mp4',
  '/media/videos/social_videos/celestique.method_1744732800_3615746984102750254_63399297172_8.mp4',
  '/media/videos/social_videos/celestique.method_1755276394_3699848591920118400_63399297172_11.mp4',
  '/media/videos/social_videos/celestique.method_1755964800_3705624018331693845_63399297172_8.mp4',
  '/media/videos/social_videos/celestique.method_1757620760_3718612678076796183_63399297172_14.mp4',
  '/media/videos/social_videos/celestique.method_1758469841_3726637494662862435_63399297172_6.mp4',
  '/media/videos/social_videos/celestique.method_1762449252_3759296024947513848_63399297172_11.mp4',
];

export default function SocialVideoSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="section-padding relative overflow-hidden" ref={ref}>
      {/* Decorative blob */}
      <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-accent-rose/10 blob" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
            The Vibe
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6">
            Follow the Journey
          </h2>
          <p className="font-sans text-charcoal-muted max-w-lg mx-auto leading-relaxed">
            Glimpses into the Celestique world &mdash; treatments, rituals,
            and the energy that flows through everything we do.
          </p>
        </motion.div>

        {/* Horizontal scrolling video strip */}
        <motion.div
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory -mx-6 px-6"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {socialVideos.map((video, i) => (
            <motion.div
              key={video}
              className="flex-shrink-0 w-[220px] md:w-[260px] aspect-[9/16] rounded-xl overflow-hidden snap-center relative group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
            >
              <video
                src={video}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </motion.div>

        {/* Instagram CTA */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <a
            href="https://www.instagram.com/celestique.method"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-sans text-sm uppercase tracking-[0.15em] text-charcoal hover:text-gold transition-colors duration-300"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
            </svg>
            Follow @celestique.method
          </a>
        </motion.div>
      </div>
    </section>
  );
}
