import { navigation } from '@/config/navigation';
import { absolute } from '@/config/site';
import { caseStudies } from '@/content/work';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    ...navigation.map(({ href }) => href),
    ...caseStudies.map(({ slug }) => `/work/${slug}/`),
    '/performance/',
  ];
  return paths.map((path) => ({ url: absolute(path) }));
}
