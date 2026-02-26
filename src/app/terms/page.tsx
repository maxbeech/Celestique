import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of Service for ${siteConfig.name}. Booking policy, cancellation terms, and service conditions.`,
  robots: { index: false, follow: true },
};

const sections = [
  {
    title: 'Acceptance of terms',
    content: `By booking a treatment, attending an event, or using any services offered by ${siteConfig.name}, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not proceed with booking.`,
  },
  {
    title: 'Booking and payment',
    content: `Appointments are confirmed upon receipt of full payment or deposit as required at the time of booking. All bookings are made through our booking platform (Momence) and are subject to availability.

Prices are as displayed at the time of booking and are subject to change. Any price changes will be communicated in advance and will not affect confirmed bookings.`,
  },
  {
    title: 'Cancellation and rescheduling',
    content: `We understand that life happens. Our cancellation policy is designed to be fair to both you and to us:

• More than 48 hours notice: full refund or free rescheduling
• 24–48 hours notice: 50% refund or one complimentary reschedule
• Less than 24 hours notice: no refund; rescheduling subject to a fee

For group events and workshops, cancellations made less than 72 hours before the event are non-refundable. This is due to the fixed costs involved in running intimate group events.

We reserve the right to cancel or reschedule sessions due to illness or unforeseen circumstances, in which case we will provide a full refund or offer an alternative appointment.`,
  },
  {
    title: 'Health and safety',
    content: `Certain medical conditions may be contraindicated for some of our treatments. You are responsible for disclosing all relevant health information during your pre-treatment consultation. ${siteConfig.name} reserves the right to decline or modify treatment if it is deemed inappropriate or unsafe for your specific health situation.

By booking, you confirm that to the best of your knowledge, you have no conditions that would contraindicate the treatment(s) you have booked, or that you have sought appropriate medical advice regarding your suitability for treatment.

Our practitioners are trained in their respective modalities but are not medical doctors. Nothing in our services constitutes medical advice, diagnosis, or treatment. We always recommend consulting your GP or specialist for medical concerns.`,
  },
  {
    title: 'Conduct and environment',
    content: `We are committed to providing a safe, inclusive, and respectful space for all clients and practitioners. We reserve the right to refuse service to anyone who behaves in a disrespectful, inappropriate, or unsafe manner.

Our studio is a scent-sensitive environment. We ask that you arrive without heavy perfume or fragrance out of consideration for other clients and practitioners.`,
  },
  {
    title: 'Workshops and events',
    content: `Attendance at workshops and events is subject to the specific terms communicated at the time of booking, in addition to these general terms. Photography and recording during sessions requires explicit permission from all participants and the facilitator.

For the Main Character Collective book club, membership is personal and non-transferable. If you are unable to attend a session, your spot cannot be transferred to another person.`,
  },
  {
    title: 'Liability',
    content: `${siteConfig.name} holds appropriate professional liability insurance. Our practitioners take all reasonable care to ensure the safety and effectiveness of treatments.

We cannot accept liability for any adverse reaction to treatment where you have not fully disclosed your health history, or where you have proceeded against our professional advice.

Our liability in all cases is limited to the value of the treatment(s) received.`,
  },
  {
    title: 'Intellectual property',
    content: `All content on this website — including text, images, videos, and design — is the property of ${siteConfig.name} and may not be reproduced, distributed, or used without explicit written permission.`,
  },
  {
    title: 'Changes to terms',
    content: `We reserve the right to update these Terms of Service at any time. Updated terms will be posted on this page with a revised date. Continued use of our services following any changes constitutes acceptance of the new terms.

These terms were last updated in February 2026.`,
  },
  {
    title: 'Contact',
    content: `For any questions regarding these terms, please contact us at ${siteConfig.email}.`,
  },
];

export default function TermsPage() {
  return (
    <section className="min-h-screen bg-warm-white pt-36 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <nav className="mb-8 flex items-center gap-2 font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted/60">
          <Link href="/" className="hover:text-gold transition-colors duration-300">Home</Link>
          <span>/</span>
          <span>Terms of Service</span>
        </nav>

        <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
          Legal
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">Terms of Service</h1>
        <p className="font-sans text-sm text-charcoal-muted mb-12">
          Last updated: February 2026 &middot; {siteConfig.name} &middot; {siteConfig.location}
        </p>

        <div className="space-y-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-serif text-2xl text-charcoal mb-4">{section.title}</h2>
              {section.content.split('\n\n').map((para, i) => (
                <p key={i} className="font-sans text-charcoal-muted leading-relaxed mb-3 text-sm md:text-base">
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-sand/40">
          <p className="font-sans text-sm text-charcoal-muted">
            Questions about these terms?{' '}
            <a href={`mailto:${siteConfig.email}`} className="text-gold hover:underline">
              {siteConfig.email}
            </a>
          </p>
          <div className="mt-4 flex gap-4">
            <Link href="/privacy" className="font-sans text-sm text-charcoal-muted hover:text-gold transition-colors duration-300">
              Privacy Policy →
            </Link>
            <Link href="/contact" className="font-sans text-sm text-charcoal-muted hover:text-gold transition-colors duration-300">
              Contact Us →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
