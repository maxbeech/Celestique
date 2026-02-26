'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { JournalPost } from '@/lib/journal';
import FadeIn from '@/components/ui/FadeIn';
import { siteConfig } from '@/lib/navigation';

interface Props {
  post: JournalPost;
  related: JournalPost[];
}

function formatBody(body: string): string[] {
  return body.split('\n\n').filter(Boolean);
}

function renderParagraph(para: string, index: number) {
  if (para.startsWith('**') && para.includes('**')) {
    // Bold heading paragraph
    const parts = para.split('**');
    return (
      <p key={index} className="font-sans text-charcoal leading-relaxed">
        {parts.map((part, i) =>
          i % 2 === 1 ? (
            <strong key={i} className="font-medium text-charcoal font-serif text-xl">
              {part}
            </strong>
          ) : (
            part
          )
        )}
      </p>
    );
  }
  return (
    <p key={index} className="font-sans text-charcoal-muted leading-relaxed text-base md:text-lg">
      {para}
    </p>
  );
}

export default function JournalPostContent({ post, related }: Props) {
  const paragraphs = formatBody(post.body);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-0 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/4 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          {/* Breadcrumbs */}
          <motion.nav
            className="mb-8 flex items-center gap-2 font-sans text-xs uppercase tracking-[0.15em] text-sand-dark/60"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="hover:text-sand transition-colors duration-300">Home</Link>
            <span className="opacity-40">/</span>
            <Link href="/journal" className="hover:text-sand transition-colors duration-300">Journal</Link>
            <span className="opacity-40">/</span>
            <span className="text-sand-dark/40 truncate max-w-[200px]">{post.title}</span>
          </motion.nav>

          <motion.p
            className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {post.category}
          </motion.p>

          <motion.h1
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-warm-white leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {post.title}
          </motion.h1>

          <motion.div
            className="flex items-center gap-4 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <span className="font-sans text-xs text-sand-dark/70">
              {new Date(post.publishedAt).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
            <span className="w-1 h-1 rounded-full bg-sand-dark/40" />
            <span className="font-sans text-xs text-sand-dark/70">{post.readTime}</span>
          </motion.div>
        </div>

        {/* Hero image — sits at the bottom of the dark section */}
        <motion.div
          className="relative max-w-4xl mx-auto px-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          <div className="relative aspect-[16/9] rounded-t-2xl overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
              priority
            />
          </div>
        </motion.div>
      </section>

      {/* Article body */}
      <section className="bg-warm-white">
        <div className="max-w-2xl mx-auto px-6 py-16 md:py-24">
          <div className="space-y-6">
            {paragraphs.map((para, i) => renderParagraph(para, i))}
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-sand/40">
            <p className="font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted mb-3">
              Topics
            </p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full border border-sand text-charcoal-muted font-sans text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* CTA inline */}
          <div className="mt-12 bg-pearl rounded-2xl p-8 text-center">
            <p className="font-serif text-2xl text-charcoal mb-3">
              Ready to experience this for yourself?
            </p>
            <p className="font-sans text-sm text-charcoal-muted mb-6">
              Book a treatment at Celestique Method and feel the difference that
              specialised, intentional care can make.
            </p>
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-7 py-3 bg-charcoal text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal-light transition-colors duration-300"
            >
              Book a Treatment
            </a>
          </div>
        </div>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="section-padding bg-pearl">
          <div className="max-w-6xl mx-auto px-6">
            <FadeIn className="mb-12">
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-3">
                Keep reading
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal">More from the journal</h2>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((relPost, i) => (
                <FadeIn key={relPost.slug} delay={i * 0.1}>
                  <Link href={`/journal/${relPost.slug}`} className="group block">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                      <Image
                        src={relPost.image}
                        alt={relPost.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <span className="font-sans text-xs tracking-[0.15em] uppercase text-gold block mb-2">
                      {relPost.category}
                    </span>
                    <h3 className="font-serif text-xl text-charcoal group-hover:text-gold transition-colors duration-300 leading-snug">
                      {relPost.title}
                    </h3>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
