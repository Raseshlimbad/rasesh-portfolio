export interface Service {
  id: string;
  name: string;
  /** One line for the homepage. */
  short: string;
  when: string;
  work: readonly string[];
}

export const services: readonly Service[] = [
  {
    id: 'technical-seo-audit',
    name: 'Technical SEO audit, with the fixes',
    short: 'I check how search engines crawl, read and index your site, then make the changes.',
    when: 'For when you have an audit nobody has acted on, or you’ve never had one.',
    work: [
      'Crawling, indexing, site structure, canonical links, sitemaps and robots.txt',
      'JavaScript rendering, checked in the code as well as in a crawler',
      'A short list in order of importance, followed by the changes themselves',
    ],
  },
  {
    id: 'search-console-indexing',
    name: 'Search Console and indexing fixes',
    short: 'Pages missing from Google, or errors you can’t explain. I find the cause and remove it.',
    when: 'For when Search Console shows errors, or important pages don’t appear in search.',
    work: [
      'Not found, server, redirect and “crawled, not indexed” reports',
      'Sitemap and internal link repairs',
      'A recrawl request, and a check once Google has been back',
    ],
  },
  {
    id: 'core-web-vitals',
    name: 'Core Web Vitals optimization',
    short: 'Faster loading, quicker taps and pages that don’t jump while you read.',
    when: 'For when your site feels slow, or your pages fail the Core Web Vitals report.',
    work: [
      'Loading (LCP), response (INP) and layout movement (CLS)',
      'Images, fonts, scripts and server rendering',
      'Before and after figures from the same test',
    ],
  },
  {
    id: 'website-migration-seo',
    name: 'SEO for a redesign or website migration',
    short: 'New design, new domain or new addresses, without losing the pages people already find.',
    when: 'For when you’re about to relaunch, or you relaunched and traffic fell.',
    work: [
      'A map from every old address to its new one',
      'Redirects, titles and content checked before launch',
      'A close watch on Search Console afterwards',
    ],
  },
  {
    id: 'on-page-seo',
    name: 'Keyword research and on-page SEO',
    short: 'Pages planned around what people are looking for, in words they would use.',
    when: 'For when your pages are sound, but they answer questions nobody is asking.',
    work: [
      'Keyword research and search intent, page by page',
      'Titles, headings, structure and internal links',
      'Service pages and articles, written or improved',
    ],
  },
];
