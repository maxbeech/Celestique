'use client';

import { siteConfig } from '@/lib/navigation';

const schemaData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  email: siteConfig.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Radlett',
    addressRegion: 'Hertfordshire',
    postalCode: 'WD7',
    addressCountry: 'GB',
  },
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: { '@type': 'GeoCoordinates', latitude: 51.6856, longitude: -0.3168 },
    geoRadius: '15000',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Holistic Treatments',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Lymphatic Drainage Massage' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sound Healing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'LED & Infrared Therapy' } },
    ],
  },
};

/** Renders JSON-LD structured data. Data is fully static with no user input. */
export default function SchemaMarkup() {
  const jsonString = JSON.stringify(schemaData);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonString }}
    />
  );
}
