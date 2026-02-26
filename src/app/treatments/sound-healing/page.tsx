import type { Metadata } from 'next';
import { siteConfig } from '@/lib/navigation';
import SoundHealingContent from './SoundHealingContent';

export const metadata: Metadata = {
  title: 'Sound Healing',
  description:
    'Sound bath and sound healing sessions in Radlett, Hertfordshire. Deep nervous system reset using crystal singing bowls. Book with Celestique Method.',
  keywords: [
    'sound healing Hertfordshire',
    'sound bath Radlett',
    'crystal singing bowls Hertfordshire',
    'nervous system reset WD7',
    'sound therapy near me',
    'benefits of sound baths',
  ],
  openGraph: {
    title: 'Sound Healing | Celestique Method',
    description:
      'Immersive sound bath sessions in Radlett, Hertfordshire. Deep nervous system reset through therapeutic sound frequencies.',
    url: `${siteConfig.url}/treatments/sound-healing`,
  },
};

export default function SoundHealingPage() {
  return <SoundHealingContent />;
}
