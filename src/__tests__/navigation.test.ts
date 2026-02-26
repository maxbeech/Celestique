import { getAllPages, mainNavigation, footerNavigation, siteConfig } from '@/lib/navigation';

describe('Navigation Config', () => {
  test('siteConfig has required fields', () => {
    expect(siteConfig.name).toBe('Celestique Method');
    expect(siteConfig.bookingUrl).toContain('momence.com');
    expect(siteConfig.bookClubUrl).toContain('momence.com');
    expect(siteConfig.email).toContain('@');
    expect(siteConfig.instagram).toContain('instagram.com');
    expect(siteConfig.location).toBeTruthy();
  });

  test('mainNavigation has required top-level pages', () => {
    const names = mainNavigation.map((n) => n.name);
    expect(names).toContain('Home');
    expect(names).toContain('The Method');
    expect(names).toContain('Treatments');
    expect(names).toContain('Contact');
    expect(names).toContain('Journal');
  });

  test('Treatments has children', () => {
    const treatments = mainNavigation.find((n) => n.name === 'Treatments');
    expect(treatments?.children).toBeDefined();
    expect(treatments!.children!.length).toBeGreaterThanOrEqual(3);
  });

  test('The Rituals has children', () => {
    const rituals = mainNavigation.find((n) => n.name === 'The Rituals');
    expect(rituals?.children).toBeDefined();
    expect(rituals!.children!.length).toBeGreaterThanOrEqual(2);
  });

  test('getAllPages returns flat list with no duplicates', () => {
    const pages = getAllPages();
    expect(pages.length).toBeGreaterThan(0);
    const hrefs = pages.map((p) => p.href);
    const unique = new Set(hrefs);
    expect(unique.size).toBe(hrefs.length);
  });

  test('getAllPages includes sitemap', () => {
    const pages = getAllPages();
    expect(pages.some((p) => p.href === '/sitemap')).toBe(true);
  });

  test('footerNavigation has all sections', () => {
    expect(footerNavigation.treatments.length).toBeGreaterThan(0);
    expect(footerNavigation.company.length).toBeGreaterThan(0);
    expect(footerNavigation.community.length).toBeGreaterThan(0);
    expect(footerNavigation.legal.length).toBeGreaterThan(0);
  });

  test('no old brand references in config', () => {
    const json = JSON.stringify(siteConfig) + JSON.stringify(mainNavigation) + JSON.stringify(footerNavigation);
    expect(json.toLowerCase()).not.toContain('alyssa');
    expect(json.toLowerCase()).not.toContain('griffith');
    expect(json.toLowerCase()).not.toContain('grafton');
    expect(json.toLowerCase()).not.toContain('kawaii');
    expect(json.toLowerCase()).not.toContain('cosplay');
  });
});
