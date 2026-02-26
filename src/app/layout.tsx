import type { Metadata } from 'next';
import { Cormorant_Garamond, Raleway } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BookNowFAB from '@/components/layout/BookNowFAB';
import AthenicWidget from '@/components/layout/AthenicWidget';
import SchemaMarkup from '@/components/layout/SchemaMarkup';
import { siteConfig } from '@/lib/navigation';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-raleway',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Holistic Wellness in ${siteConfig.location}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'lymphatic drainage Radlett',
    'sound healing Hertfordshire',
    'wellness workshops WD7',
    'holistic wellness Radlett',
    'LED light therapy Hertfordshire',
    'infrared therapy Herts',
    'post-surgery lymphatic massage',
    'natural bloat remedies',
    'sound bath nervous system',
    'women wellness Hertfordshire',
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: siteConfig.url,
    title: `${siteConfig.name} | Holistic Wellness in ${siteConfig.location}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: '/media/logos/logo-light_brown_bg.jpg',
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Holistic Wellness in ${siteConfig.location}`,
    description: siteConfig.description,
    images: ['/media/logos/logo-light_brown_bg.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${raleway.variable}`}>
      <head>
        <SchemaMarkup />
      </head>
      <body className="font-sans antialiased bg-warm-white text-charcoal">
        <Header />
        <main>{children}</main>
        <Footer />
        <BookNowFAB />
        <AthenicWidget />
      </body>
    </html>
  );
}
