import type { Metadata } from 'next';
import { siteConfig } from '@/lib/navigation';
import BookClubContent from './BookClubContent';

export const metadata: Metadata = {
  title: 'Main Character Collective',
  description:
    'An exclusive women-only book club in Radlett, Hertfordshire. Fantasy and romance titles. Limited to 20 members. Monthly in-person gatherings at The Brass Monkey.',
  keywords: [
    'book club Radlett',
    'women book club Hertfordshire',
    'Main Character Collective',
    'fantasy romance book club WD7',
    'book club near me Radlett',
  ],
  openGraph: {
    title: 'Main Character Collective | Celestique Method',
    description:
      'An exclusive women-only book club for fantasy and romance readers. Limited to 20 members. Based in Radlett, Hertfordshire.',
    url: `${siteConfig.url}/rituals/book-club`,
  },
};

export default function BookClubPage() {
  return <BookClubContent />;
}
