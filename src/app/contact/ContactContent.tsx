'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/ui/PageHero';
import FadeIn from '@/components/ui/FadeIn';
import { siteConfig } from '@/lib/navigation';

const inquiryTypes = [
  'Booking a treatment',
  'Treatment questions',
  'Post-surgery recovery advice',
  'Private event enquiry',
  'Main Character Collective',
  'Workshop information',
  'Other',
];

export default function ContactContent() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    inquiry: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [formRef, formInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Build a mailto link with the form data
    const subject = encodeURIComponent(`Celestique Method Enquiry: ${formState.inquiry}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\nEnquiry type: ${formState.inquiry}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="We'd love to"
        titleItalic="hear from you"
        subtitle="Whether you have questions about treatments, want to discuss your wellness goals, or are enquiring about events — we are here."
      />

      <section className="section-padding bg-warm-white" ref={formRef}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

            {/* Contact info */}
            <FadeIn direction="left">
              <div className="space-y-12">
                <div>
                  <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-6">
                    Contact Information
                  </p>
                  <div className="space-y-6">
                    <div>
                      <p className="font-sans text-xs uppercase tracking-[0.15em] text-gold mb-2">
                        Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-serif text-xl text-charcoal hover:text-gold transition-colors duration-300"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                    <div>
                      <p className="font-sans text-xs uppercase tracking-[0.15em] text-gold mb-2">
                        Instagram
                      </p>
                      <a
                        href={siteConfig.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-serif text-xl text-charcoal hover:text-gold transition-colors duration-300"
                      >
                        @celestique.method
                      </a>
                    </div>
                    <div>
                      <p className="font-sans text-xs uppercase tracking-[0.15em] text-gold mb-2">
                        Location
                      </p>
                      <p className="font-serif text-xl text-charcoal">
                        {siteConfig.location}
                      </p>
                      <p className="font-sans text-sm text-charcoal-muted mt-1">
                        Exact address confirmed upon booking
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick actions */}
                <div>
                  <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-6">
                    Quick Actions
                  </p>
                  <div className="space-y-3">
                    <a
                      href={siteConfig.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full px-6 py-4 bg-charcoal text-warm-white rounded-xl hover:bg-charcoal-light transition-colors duration-300 group"
                    >
                      <span className="font-sans text-sm uppercase tracking-[0.15em]">Book a Treatment</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </a>
                    <a
                      href={siteConfig.bookClubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full px-6 py-4 border border-sand text-charcoal rounded-xl hover:border-charcoal hover:bg-pearl/50 transition-colors duration-300 group"
                    >
                      <span className="font-sans text-sm uppercase tracking-[0.15em]">Join the Book Club</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </a>
                    <Link
                      href="/rituals/workshops"
                      className="flex items-center justify-between w-full px-6 py-4 border border-sand text-charcoal rounded-xl hover:border-charcoal hover:bg-pearl/50 transition-colors duration-300 group"
                    >
                      <span className="font-sans text-sm uppercase tracking-[0.15em]">View Workshops</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>

                {/* Studio image */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image
                    src="/media/photos/studio.jpg"
                    alt="Celestique Method studio"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </FadeIn>

            {/* Contact form */}
            <FadeIn direction="right" delay={0.2}>
              <div>
                <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-6">
                  Send a Message
                </p>

                {submitted ? (
                  <motion.div
                    className="bg-pearl rounded-2xl p-10 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="w-14 h-14 rounded-full bg-gold/15 flex items-center justify-center mx-auto mb-5">
                      <span className="text-gold text-2xl">✓</span>
                    </div>
                    <h3 className="font-serif text-2xl text-charcoal mb-3">Message sent</h3>
                    <p className="font-sans text-charcoal-muted leading-relaxed">
                      Your email client should have opened. If not, you can reach us directly at{' '}
                      <a href={`mailto:${siteConfig.email}`} className="text-gold hover:underline">
                        {siteConfig.email}
                      </a>
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 font-sans text-sm uppercase tracking-[0.15em] text-charcoal-muted hover:text-gold transition-colors duration-300"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0, y: 20 }}
                    animate={formInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.3 }}
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted mb-2">
                          Your name
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          className="w-full px-4 py-3 border border-sand rounded-xl font-sans text-sm text-charcoal placeholder:text-charcoal-muted/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors duration-200 bg-warm-white"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="block font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted mb-2">
                          Email address
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full px-4 py-3 border border-sand rounded-xl font-sans text-sm text-charcoal placeholder:text-charcoal-muted/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors duration-200 bg-warm-white"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted mb-2">
                        What are you enquiring about?
                      </label>
                      <select
                        required
                        value={formState.inquiry}
                        onChange={(e) => setFormState({ ...formState, inquiry: e.target.value })}
                        className="w-full px-4 py-3 border border-sand rounded-xl font-sans text-sm text-charcoal focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors duration-200 bg-warm-white appearance-none"
                      >
                        <option value="">Select a topic</option>
                        {inquiryTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted mb-2">
                        Your message
                      </label>
                      <textarea
                        required
                        rows={6}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full px-4 py-3 border border-sand rounded-xl font-sans text-sm text-charcoal placeholder:text-charcoal-muted/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-colors duration-200 bg-warm-white resize-none"
                        placeholder="Tell us a little about what you're looking for..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-charcoal text-warm-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-charcoal-light transition-colors duration-300 rounded-xl"
                    >
                      Send Message
                    </button>

                    <p className="font-sans text-xs text-charcoal-muted/60 text-center leading-relaxed">
                      Submitting will open your email client. We respond to all enquiries within 48 hours.
                    </p>
                  </motion.form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="py-16 bg-pearl">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
              Common Questions
            </p>
            <h2 className="font-serif text-3xl text-charcoal mb-6">
              Before you get in touch
            </h2>
            <p className="font-sans text-charcoal-muted leading-relaxed mb-8">
              Many of the most common questions about our treatments, pricing, and what to
              expect are answered on our individual treatment pages.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { label: 'Lymphatic Drainage FAQ', href: '/treatments/lymphatic-drainage' },
                { label: 'Sound Healing FAQ', href: '/treatments/sound-healing' },
                { label: 'LED & Infrared FAQ', href: '/treatments/led-infrared' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-5 py-2.5 border border-sand rounded-full font-sans text-sm text-charcoal hover:border-gold hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
