import type { Metadata } from 'next';
import { siteConfig } from '@/lib/navigation';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Celestique Method in Radlett, Hertfordshire. Book a consultation, ask a question, or enquire about private events.',
  keywords: [
    'contact Celestique Method',
    'book consultation Radlett',
    'wellness consultation Hertfordshire',
    'holistic therapist contact WD7',
  ],
  openGraph: {
    title: 'Contact | Celestique Method',
    description:
      'Get in touch with Celestique Method — holistic wellness in Radlett, Hertfordshire.',
    url: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
