import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/navigation';
import MethodContent from './MethodContent';

export const metadata: Metadata = {
  title: 'The Method',
  description:
    'Discover the Celestique Method — a holistic approach weaving lymphatic drainage, sound healing, and light therapy into a complete system for women\'s wellness in Hertfordshire.',
  keywords: [
    'Celestique Method',
    'holistic wellness philosophy',
    'lymphatic drainage sound healing combined',
    'women\'s wellness Hertfordshire',
    'holistic treatment approach Radlett',
  ],
  openGraph: {
    title: 'The Method | Celestique Method',
    description:
      'The philosophy behind our three-pillar approach to holistic women\'s wellness in Radlett, Hertfordshire.',
    url: `${siteConfig.url}/the-method`,
  },
};

export default function TheMethodPage() {
  return <MethodContent />;
}
