import type { Metadata } from 'next';
import { siteConfig } from '@/lib/navigation';
import LymphaticContent from './LymphaticContent';

export const metadata: Metadata = {
  title: 'Lymphatic Drainage',
  description:
    'Professional Manual Lymphatic Drainage in Radlett, Hertfordshire. Reduce bloating, support detox, accelerate post-surgery recovery. Book with Celestique Method.',
  keywords: [
    'lymphatic drainage Radlett',
    'manual lymphatic drainage Hertfordshire',
    'post-surgery lymphatic massage Herts',
    'lymphatic massage WD7',
    'bloating treatment Hertfordshire',
    'lymphatic drainage near me',
  ],
  openGraph: {
    title: 'Lymphatic Drainage | Celestique Method',
    description:
      'Professional lymphatic drainage in Radlett, Hertfordshire. Reduce bloating, detox, and restore flow.',
    url: `${siteConfig.url}/treatments/lymphatic-drainage`,
  },
};

export default function LymphaticDrainagePage() {
  return <LymphaticContent />;
}
