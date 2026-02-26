'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/lib/navigation';

const heroVideos = [
  '/media/videos/home_hero/5669041-hd_1280_720_30fps.mp4',
  '/media/videos/home_hero/6186705-hd_1280_720_25fps.mp4',
  '/media/videos/home_hero/9335788-hd_1280_720_25fps.mp4',
];

export default function HeroSection() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      setCurrentVideo((prev) => (prev + 1) % heroVideos.length);
    };

    video.addEventListener('ended', handleEnded);
    return () => video.removeEventListener('ended', handleEnded);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.load();
      video.play().catch(() => {});
    }
  }, [currentVideo]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src={heroVideos[currentVideo]}
        muted
        playsInline
        autoPlay
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Grain texture */}
      <div className="absolute inset-0 grain" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        <motion.p
          className="font-sans text-xs tracking-[0.35em] uppercase text-sand-light/80 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {siteConfig.location}
        </motion.p>

        <motion.h1
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-warm-white leading-[0.95] mb-6 max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Reconnect.
          <br />
          <span className="italic font-light">Reclaim.</span>
          <br />
          Restore.
        </motion.h1>

        <motion.p
          className="font-sans text-base md:text-lg text-sand-light/90 max-w-xl mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          Non-invasive holistic treatments blending physical drainage
          with energetic healing for the modern woman.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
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
            href="#the-method"
            className="px-8 py-3.5 border border-warm-white/40 text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-warm-white/10 transition-colors duration-300"
          >
            Discover More
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-warm-white/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
