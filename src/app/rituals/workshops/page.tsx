import type { Metadata } from 'next';
import { siteConfig } from '@/lib/navigation';
import WorkshopsContent from './WorkshopsContent';

export const metadata: Metadata = {
  title: 'Workshops & Events',
  description:
    'Group sound baths, The Reset Ritual, and wellness workshops in Radlett, Hertfordshire. Intentional gatherings for women seeking restoration and connection.',
  keywords: [
    'wellness workshops Radlett',
    'sound bath events Hertfordshire',
    'The Reset Ritual WD7',
    'group wellness events near me',
    'women wellness workshops Herts',
  ],
  openGraph: {
    title: 'Workshops & Events | Celestique Method',
    description:
      'Group sound baths and wellness workshops in Radlett, Hertfordshire. Reserve your spot for The Reset Ritual and more.',
    url: `${siteConfig.url}/rituals/workshops`,
  },
};

export default function WorkshopsPage() {
  return <WorkshopsContent />;
}
