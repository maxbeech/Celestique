import { journalPosts, getPostBySlug, getRelatedPosts, journalCategories } from '@/lib/journal';

describe('Journal data', () => {
  test('journalPosts is non-empty', () => {
    expect(journalPosts.length).toBeGreaterThan(0);
  });

  test('every post has required fields', () => {
    for (const post of journalPosts) {
      expect(post.slug).toBeTruthy();
      expect(post.title).toBeTruthy();
      expect(post.excerpt).toBeTruthy();
      expect(post.category).toBeTruthy();
      expect(post.readTime).toBeTruthy();
      expect(post.publishedAt).toBeTruthy();
      expect(post.image).toBeTruthy();
      expect(post.body).toBeTruthy();
      expect(Array.isArray(post.tags)).toBe(true);
    }
  });

  test('slugs are unique', () => {
    const slugs = journalPosts.map((p) => p.slug);
    const unique = new Set(slugs);
    expect(unique.size).toBe(slugs.length);
  });

  test('slugs are URL-friendly (no spaces, lowercase)', () => {
    for (const post of journalPosts) {
      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  test('publishedAt dates are valid ISO date strings', () => {
    for (const post of journalPosts) {
      const date = new Date(post.publishedAt);
      expect(isNaN(date.getTime())).toBe(false);
    }
  });

  test('getPostBySlug returns correct post', () => {
    const firstSlug = journalPosts[0].slug;
    const post = getPostBySlug(firstSlug);
    expect(post).toBeDefined();
    expect(post!.slug).toBe(firstSlug);
  });

  test('getPostBySlug returns undefined for unknown slug', () => {
    const post = getPostBySlug('this-slug-does-not-exist-xyz-123');
    expect(post).toBeUndefined();
  });

  test('getRelatedPosts excludes current post', () => {
    const firstSlug = journalPosts[0].slug;
    const related = getRelatedPosts(firstSlug, 3);
    expect(related.every((p) => p.slug !== firstSlug)).toBe(true);
  });

  test('getRelatedPosts respects count limit', () => {
    const related = getRelatedPosts(journalPosts[0].slug, 2);
    expect(related.length).toBeLessThanOrEqual(2);
  });

  test('journalCategories is non-empty and contains unique values', () => {
    expect(journalCategories.length).toBeGreaterThan(0);
    const unique = new Set(journalCategories);
    expect(unique.size).toBe(journalCategories.length);
  });

  test('image paths start with /media/', () => {
    for (const post of journalPosts) {
      expect(post.image).toMatch(/^\/media\//);
    }
  });
});
