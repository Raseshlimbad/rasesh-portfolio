import { absolute } from '@/config/site';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

/** Test builds stay crawlable on purpose: a crawler has to read a page to see its noindex tag. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: absolute('/sitemap.xml') };
}
