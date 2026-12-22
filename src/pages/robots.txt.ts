import type { APIRoute } from 'astro';

// Test builds stay crawlable on purpose: a crawler has to read a page to see its noindex tag.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`);
