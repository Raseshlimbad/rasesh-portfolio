import type { Metadata } from 'next';
import { indexable, site } from './site';

interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** File name in /social/, 1200 by 630 pixels. */
  image: string;
  type?: 'website' | 'article' | 'profile';
}

/** Every page describes itself in full, so nothing falls back to a shared default. */
export function pageMetadata({ title, description, path, image, type = 'website' }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: indexable ? undefined : { index: false },
    openGraph: {
      type,
      title,
      description,
      url: path,
      siteName: site.name,
      images: [{ url: `/social/${image}`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
