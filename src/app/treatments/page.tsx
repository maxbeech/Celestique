import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/lib/navigation';
import TreatmentsContent from './TreatmentsContent';

export const metadata: Metadata = {
  title: 'Treatments',
  description:
    'Explore the full range of Celestique Method treatments: lymphatic drainage, sound healing, and LED & infrared therapy in Radlett, Hertfordshire.',
  keywords: [
    'lymphatic drainage Radlett',
    'sound healing Hertfordshire',
    'LED light therapy WD7',
    'holistic treatments Radlett',
    'wellness treatments Hertfordshire',
  ],
  openGraph: {
    title: 'Treatments | Celestique Method',
    description:
      'Holistic treatments for modern women in Radlett, Hertfordshire. Lymphatic drainage, sound healing, and LED & infrared therapy.',
    url: `${siteConfig.url}/treatments`,
  },
};

export default function TreatmentsPage() {
  return <TreatmentsContent />;
}
