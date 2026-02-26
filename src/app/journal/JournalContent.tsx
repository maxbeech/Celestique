'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';
import { journalPosts, journalCategories } from '@/lib/journal';

function PostCard({ post, index }: { post: (typeof journalPosts)[0]; index: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/journal/${post.slug}`} className="group block">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-5">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-charcoal/5 transition-colors duration-500" />
          <div className="absolute top-4 left-4">
            <span className="glass rounded-full px-3 py-1 font-sans text-xs text-charcoal">
              {post.category}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-3">
          <span className="font-sans text-xs text-charcoal-muted">
            {new Date(post.publishedAt).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
          <span className="w-1 h-1 rounded-full bg-sand-dark" />
          <span className="font-sans text-xs text-charcoal-muted">{post.readTime}</span>
        </div>

        <h3 className="font-serif text-xl md:text-2xl text-charcoal mb-2 leading-snug group-hover:text-gold transition-colors duration-300">
          {post.title}
        </h3>
        <p className="font-sans text-sm text-charcoal-muted leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>

        <div className="mt-4 inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.15em] text-charcoal group-hover:text-gold transition-colors duration-300 group/link">
          Read more
          <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
        </div>
      </Link>
    </motion.article>
  );
}

export default function JournalContent() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory
    ? journalPosts.filter((p) => p.category === activeCategory)
    : journalPosts;

  const featuredPost = journalPosts[0];
  const remainingPosts = filtered.slice(activeCategory ? 0 : 1);

  return (
    <>
      <PageHero
        eyebrow="The Celestique Journal"
        title="The science of flow"
        titleItalic="& self-love rituals"
        subtitle="Evidence-informed insights on lymphatic health, sound healing, light therapy, and the practice of living well in your body."
      />

      {/* Featured post */}
      {!activeCategory && (
        <section className="pt-20 pb-10 bg-warm-white">
          <div className="max-w-6xl mx-auto px-6">
            <FadeIn>
              <Link href={`/journal/${featuredPost.slug}`} className="group block">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority
                    />
                    <div className="absolute top-5 left-5">
                      <span className="glass rounded-full px-3 py-1.5 font-sans text-xs text-charcoal">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="font-sans text-xs tracking-[0.2em] uppercase text-gold block mb-3">
                      {featuredPost.category}
                    </span>
                    <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal mb-4 leading-tight group-hover:text-gold transition-colors duration-300">
                      {featuredPost.title}
                    </h2>
                    <p className="font-sans text-charcoal-muted leading-relaxed mb-5">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="font-sans text-xs text-charcoal-muted">
                        {new Date(featuredPost.publishedAt).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-sand-dark" />
                      <span className="font-sans text-xs text-charcoal-muted">{featuredPost.readTime}</span>
                    </div>
                    <span className="inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.15em] text-charcoal group-hover:text-gold transition-colors duration-300 border-b border-charcoal/20 group-hover:border-gold pb-0.5">
                      Read the article
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Category filter */}
      <section className={`${!activeCategory ? 'pt-10' : 'pt-20'} pb-4 bg-warm-white`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full font-sans text-xs uppercase tracking-[0.15em] transition-all duration-300 ${
                !activeCategory
                  ? 'bg-charcoal text-warm-white'
                  : 'border border-sand text-charcoal-muted hover:border-charcoal'
              }`}
            >
              All
            </button>
            {journalCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
                className={`px-4 py-2 rounded-full font-sans text-xs uppercase tracking-[0.15em] transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-charcoal text-warm-white'
                    : 'border border-sand text-charcoal-muted hover:border-charcoal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="section-padding bg-warm-white">
        <div className="max-w-6xl mx-auto px-6">
          {remainingPosts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {remainingPosts.map((post, i) => (
                <PostCard key={post.slug} post={post} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="font-serif text-2xl text-charcoal mb-3">
                No articles in this category yet
              </p>
              <p className="font-sans text-charcoal-muted mb-6">
                Check back soon — new articles are added regularly.
              </p>
              <button
                onClick={() => setActiveCategory(null)}
                className="font-sans text-sm uppercase tracking-[0.15em] text-gold hover:text-charcoal transition-colors duration-300"
              >
                View all articles →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand-dark mb-5">
              Ready for the real thing?
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-warm-white mb-6">
              Reading about it is the beginning.
              <br />
              <span className="italic font-light">Feeling it is the point.</span>
            </h2>
            <a
              href="https://momence.com/appointments/appointment-reservation/120676?utm_source=website&utm_medium=journal&utm_content=cta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3.5 bg-warm-white text-charcoal font-sans text-sm uppercase tracking-[0.2em] hover:bg-sand-light transition-colors duration-300"
            >
              Book a Treatment
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
