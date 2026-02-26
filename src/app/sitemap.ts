import { MetadataRoute } from 'next';
import { getAllPages, siteConfig } from '@/lib/navigation';
import { journalPosts } from '@/lib/journal';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = getAllPages();

  const staticPages: MetadataRoute.Sitemap = pages.map((page) => ({
    url: `${siteConfig.url}${page.href}`,
    lastModified: new Date(),
    changeFrequency: page.href === '/' ? 'weekly' : 'monthly',
    priority: page.href === '/' ? 1 : 0.8,
  }));

  // Journal post pages — revalidated weekly, good authority signals
  const journalPages: MetadataRoute.Sitemap = journalPosts.map((post) => ({
    url: `${siteConfig.url}/journal/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...journalPages];
}
