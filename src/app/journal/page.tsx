import type { Metadata } from 'next';
import { siteConfig } from '@/lib/navigation';
import JournalContent from './JournalContent';

export const metadata: Metadata = {
  title: 'The Journal',
  description:
    'The Celestique Method journal — the science of flow, self-love rituals, and evidence-based wellness insights for women in Hertfordshire.',
  keywords: [
    'lymphatic health Hertfordshire',
    'sound healing for stress',
    'wellness blog Radlett',
    'natural bloat remedies for women',
    'LED light therapy benefits',
  ],
  openGraph: {
    title: 'The Journal | Celestique Method',
    description:
      'The science of flow, self-love rituals, and wellness insights. The Celestique Method journal.',
    url: `${siteConfig.url}/journal`,
  },
};

export default function JournalPage() {
  return <JournalContent />;
}
