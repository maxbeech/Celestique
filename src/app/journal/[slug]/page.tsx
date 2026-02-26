import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { journalPosts, getPostBySlug, getRelatedPosts } from '@/lib/journal';
import { siteConfig } from '@/lib/navigation';
import JournalPostContent from './JournalPostContent';

interface Props {
  params: { slug: string };
}

export const revalidate = 604800; // 1 week ISR

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: 'Post Not Found' };

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    openGraph: {
      title: `${post.title} | Celestique Method`,
      description: post.excerpt,
      url: `${siteConfig.url}/journal/${post.slug}`,
      type: 'article',
      publishedTime: post.publishedAt,
      images: [{ url: post.image, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default function JournalPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = getRelatedPosts(params.slug, 3);

  return <JournalPostContent post={post} related={related} />;
}
