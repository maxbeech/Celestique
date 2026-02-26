import type { Metadata } from 'next';
import { siteConfig } from '@/lib/navigation';
import RitualsContent from './RitualsContent';

export const metadata: Metadata = {
  title: 'The Rituals',
  description:
    'Wellness workshops, events, and community gatherings in Radlett, Hertfordshire. Group sound baths, The Reset Ritual, and the Main Character Collective book club.',
  keywords: [
    'wellness workshops Hertfordshire',
    'wellness events Radlett',
    'sound bath workshop WD7',
    'womens wellness community Hertfordshire',
    'group wellness events near me',
  ],
  openGraph: {
    title: 'The Rituals | Celestique Method',
    description:
      'Workshops, events, and community for women in Radlett, Hertfordshire.',
    url: `${siteConfig.url}/rituals`,
  },
};

export default function RitualsPage() {
  return <RitualsContent />;
}
