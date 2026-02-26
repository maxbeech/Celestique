export interface NavItem {
  name: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export const siteConfig = {
  name: 'Celestique Method',
  tagline: 'Reconnect. Reclaim. Restore.',
  description:
    'Empowering women to reconnect with their bodies and reclaim their energy through non-invasive, holistic treatments blending physical drainage with energetic healing.',
  url: 'https://celestiquemethod.com',
  location: 'Radlett, Hertfordshire',
  postcode: 'WD7',
  email: 'hello@celestiquemethod.com',
  instagram: 'https://www.instagram.com/celestique.method',
  bookingUrl:
    'https://momence.com/appointments/appointment-reservation/120676?utm_source=website&utm_medium=cta&utm_content=book_now',
  bookClubUrl:
    'https://momence.com/Celestique/Main-Character-Collective/131341780?utm_source=website&utm_medium=cta&utm_content=book_club',
};

export const mainNavigation: NavItem[] = [
  { name: 'Home', href: '/' },
  {
    name: 'The Method',
    href: '/the-method',
    description: 'Our philosophy and approach to holistic wellness',
  },
  {
    name: 'Treatments',
    href: '/treatments',
    description: 'Explore our range of holistic treatments',
    children: [
      {
        name: 'Lymphatic Drainage',
        href: '/treatments/lymphatic-drainage',
        description: 'Reduce bloating, detox, and restore flow',
      },
      {
        name: 'Sound Healing',
        href: '/treatments/sound-healing',
        description: 'Deep nervous system reset through sound',
      },
      {
        name: 'LED & Infrared Therapy',
        href: '/treatments/led-infrared',
        description: 'The science of healing light',
      },
    ],
  },
  {
    name: 'The Rituals',
    href: '/rituals',
    description: 'Workshops, events, and community gatherings',
    children: [
      {
        name: 'Workshops & Events',
        href: '/rituals/workshops',
        description: 'The Reset Ritual and more',
      },
      {
        name: 'Main Character Collective',
        href: '/rituals/book-club',
        description: 'Our exclusive women-only book club',
      },
    ],
  },
  {
    name: 'Journal',
    href: '/journal',
    description: 'The science of flow and self-love rituals',
  },
  {
    name: 'Contact',
    href: '/contact',
    description: 'Get in touch or book a consultation',
  },
];

export const footerNavigation = {
  treatments: [
    { name: 'Lymphatic Drainage', href: '/treatments/lymphatic-drainage' },
    { name: 'Sound Healing', href: '/treatments/sound-healing' },
    { name: 'LED & Infrared Therapy', href: '/treatments/led-infrared' },
  ],
  company: [
    { name: 'The Method', href: '/the-method' },
    { name: 'Journal', href: '/journal' },
    { name: 'Contact', href: '/contact' },
  ],
  community: [
    { name: 'Workshops & Events', href: '/rituals/workshops' },
    { name: 'Main Character Collective', href: '/rituals/book-club' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Sitemap', href: '/sitemap' },
  ],
};

/** Flatten all navigation items for sitemap generation */
export function getAllPages(): { name: string; href: string; description?: string }[] {
  const pages: { name: string; href: string; description?: string }[] = [];

  function traverse(items: NavItem[]) {
    for (const item of items) {
      pages.push({ name: item.name, href: item.href, description: item.description });
      if (item.children) {
        traverse(item.children);
      }
    }
  }

  traverse(mainNavigation);

  // Add legal/footer-only pages
  for (const item of footerNavigation.legal) {
    if (!pages.some((p) => p.href === item.href)) {
      pages.push({ name: item.name, href: item.href });
    }
  }

  return pages;
}
