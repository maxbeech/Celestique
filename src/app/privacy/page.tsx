import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name}. How we collect, use, and protect your personal information.`,
  robots: { index: false, follow: true },
};

const sections = [
  {
    title: 'Information we collect',
    content: `When you book a treatment or contact us, we may collect your name, email address, phone number, and health information relevant to your treatments. This information is collected directly from you and is used solely to provide and improve our services.

We do not collect any information automatically beyond standard website analytics (such as page visits and session duration) which are collected in aggregate and anonymised form through privacy-respecting tools.`,
  },
  {
    title: 'How we use your information',
    content: `We use your personal information to: confirm and manage your bookings; communicate with you about your appointments and treatments; send you information about our services and events that you have requested; respond to your enquiries; and comply with our professional obligations as holistic wellness practitioners.

We will never sell, rent, or share your personal information with third parties for marketing purposes. Health information you share with us is treated with the utmost confidentiality and used only to inform and improve your treatment.`,
  },
  {
    title: 'Health information',
    content: `Given the nature of our services, we collect health information as part of pre-treatment consultations. This information is strictly confidential, stored securely, and used only to ensure your treatments are safe and appropriately tailored to your needs.

You have the right to request access to, correction of, or deletion of any health information we hold about you at any time.`,
  },
  {
    title: 'Data retention',
    content: `We retain your personal information for as long as necessary to provide our services and comply with legal obligations. Booking and health records are retained for a minimum of seven years in accordance with professional practice standards. You may request deletion of your data subject to these retention requirements.`,
  },
  {
    title: 'Your rights',
    content: `Under UK GDPR, you have the right to: access the personal data we hold about you; request correction of inaccurate data; request deletion of your data (subject to legal retention requirements); object to processing of your data; withdraw consent at any time; and lodge a complaint with the Information Commissioner's Office (ICO).

To exercise any of these rights, please contact us at ${siteConfig.email}.`,
  },
  {
    title: 'Cookies',
    content: `Our website uses only essential cookies necessary for the site to function. We do not use tracking cookies, advertising cookies, or any form of cross-site tracking. You can disable cookies in your browser settings, though this may affect some site functionality.`,
  },
  {
    title: 'Third party services',
    content: `We use Momence for appointment booking. When you book through our site, you will be directed to Momence's platform, which has its own privacy policy. We recommend reviewing Momence's privacy policy for information about how they handle your data.

We may also use third-party email services to communicate with you, subject to appropriate data processing agreements.`,
  },
  {
    title: 'Contact',
    content: `If you have any questions about this privacy policy or how we handle your personal information, please contact us at ${siteConfig.email}.

This policy was last updated in February 2026 and may be updated periodically to reflect changes in our practices or legal requirements.`,
  },
];

export default function PrivacyPage() {
  return (
    <section className="min-h-screen bg-warm-white pt-36 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <nav className="mb-8 flex items-center gap-2 font-sans text-xs uppercase tracking-[0.15em] text-charcoal-muted/60">
          <Link href="/" className="hover:text-gold transition-colors duration-300">Home</Link>
          <span>/</span>
          <span>Privacy Policy</span>
        </nav>

        <p className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal-muted mb-4">
          Legal
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">Privacy Policy</h1>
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
            Questions about this policy?{' '}
            <a href={`mailto:${siteConfig.email}`} className="text-gold hover:underline">
              {siteConfig.email}
            </a>
          </p>
          <div className="mt-4 flex gap-4">
            <Link href="/terms" className="font-sans text-sm text-charcoal-muted hover:text-gold transition-colors duration-300">
              Terms of Service →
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
