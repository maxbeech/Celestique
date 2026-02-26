import type { Metadata } from 'next';
import { siteConfig } from '@/lib/navigation';
import LEDContent from './LEDContent';

export const metadata: Metadata = {
  title: 'LED & Infrared Therapy',
  description:
    'LED and infrared light therapy in Radlett, Hertfordshire. Reduce inflammation, stimulate collagen, improve skin and accelerate healing. Book with Celestique Method.',
  keywords: [
    'LED light therapy Hertfordshire',
    'infrared therapy Radlett',
    'LED therapy for acne Hertfordshire',
    'photobiomodulation WD7',
    'collagen stimulation light therapy',
    'infrared healing Herts',
  ],
  openGraph: {
    title: 'LED & Infrared Therapy | Celestique Method',
    description:
      'Advanced light therapy in Radlett, Hertfordshire. Reduce inflammation, stimulate collagen, and accelerate healing.',
    url: `${siteConfig.url}/treatments/led-infrared`,
  },
};

export default function LEDInfraredPage() {
  return <LEDContent />;
}
