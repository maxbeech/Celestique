# Celestique Method

Holistic wellness website for Celestique Method — empowering women to reconnect with their bodies and reclaim their energy through non-invasive, holistic treatments in Radlett, Hertfordshire.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom "Celestial Neutrals" palette
- **Animations**: Framer Motion
- **UI**: Headless UI, Heroicons
- **Deployment**: Vercel (free plan optimised)
- **Testing**: Jest + React Testing Library

## Getting Started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # Production build
npm test        # Run test suite
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── page.tsx      # Homepage
│   ├── sitemap/      # Visual sitemap page
│   └── sitemap.ts    # XML sitemap (auto-generated)
├── components/
│   ├── home/         # Homepage sections
│   └── layout/       # Header, Footer, BookNowFAB, SchemaMarkup
├── lib/
│   └── navigation.ts # Centralised nav config (powers header, footer, sitemap)
└── __tests__/        # Test suite
```

## Navigation Config

All pages are defined in `src/lib/navigation.ts`. Adding/removing pages here automatically updates:
- Header navigation (desktop + mobile)
- Footer links
- Visual sitemap page (`/sitemap`)
- XML sitemap (`/sitemap.xml`)

## Key Features

- Video hero with looping background clips
- Glassmorphism header with scroll-aware styling
- Floating "Book Now" FAB linking to Momence booking
- Organic fluid shapes and grain textures
- Schema.org LocalBusiness structured data
- SEO-optimised metadata with local keywords
- Social video showcase from Instagram content
