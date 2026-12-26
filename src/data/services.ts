export type Sign = 'crawl' | 'title' | 'links' | 'pen' | 'horn' | 'spanner';

export interface Service {
  name: string;
  line: string;
  detail: string;
  sign: Sign;
}

export const services: readonly Service[] = [
  {
    name: 'Technical SEO',
    line: 'Can Google get in?',
    detail:
      'Crawling, indexing, redirects, canonicals, sitemaps, structured data, JavaScript rendering and Core Web Vitals.',
    sign: 'crawl',
  },
  {
    name: 'On-page SEO',
    line: 'Does the page say what it sells?',
    detail: 'Keyword research, search intent, titles, headings, page structure and internal links.',
    sign: 'title',
  },
  {
    name: 'Off-page SEO',
    line: 'Does anyone else vouch for you?',
    detail: 'Competitor and backlink research, directories, company profiles and Google Business Profile.',
    sign: 'links',
  },
  {
    name: 'Content',
    line: 'Is it worth stopping for?',
    detail: 'Content plans, service pages, use-case pages and blog posts, written around what people ask.',
    sign: 'pen',
  },
  {
    name: 'Social media',
    line: 'Are you there every morning?',
    detail: 'Monthly calendars, posts, carousels and short videos for LinkedIn, YouTube, X and Facebook.',
    sign: 'horn',
  },
  {
    name: 'The actual fixing',
    line: 'Who changes the code?',
    detail: 'I do. I was a full-stack developer first, so the audit does not end as a PDF in your inbox.',
    sign: 'spanner',
  },
];

export const tools = 'Search Console, GA4, Microsoft Clarity, Ahrefs, Semrush, Screaming Frog, PageSpeed Insights';
