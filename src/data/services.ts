export type Sign = 'crawl' | 'title' | 'pen' | 'links' | 'horn' | 'mail' | 'answer' | 'spanner';

export interface Service {
  name: string;
  /** For places where the full name does not fit. */
  short?: string;
  line: string;
  detail: string;
  sign: Sign;
  /** What the opening says once this job is done. The last service is the one behind all the others. */
  done?: string;
}

export const services: readonly Service[] = [
  {
    name: 'Technical SEO',
    line: 'Can Google get in?',
    detail:
      'Crawling, indexing, redirects, canonicals, sitemaps, structured data, JavaScript rendering and Core Web Vitals.',
    sign: 'crawl',
    done: 'Google can open every page that matters.',
  },
  {
    name: 'On-page SEO',
    line: 'Does the page say what it sells?',
    detail: 'Keyword research, search intent, titles, headings, page structure and internal links.',
    sign: 'title',
    done: 'Each page says clearly what it sells.',
  },
  {
    name: 'Content writing',
    line: 'Does it answer the question?',
    detail: 'Content plans, website copy, service pages and blog posts, written around what people search for.',
    sign: 'pen',
    done: 'The words answer what people really ask.',
  },
  {
    name: 'Off-page SEO',
    line: 'Does anyone else vouch for you?',
    detail: 'Competitor and backlink research, directories, company profiles and Google Business Profile.',
    sign: 'links',
    done: 'Other websites vouch for you.',
  },
  {
    name: 'Social media management',
    short: 'Social media',
    line: 'Do you show up every week?',
    detail: 'Monthly calendars, posts, carousels and short videos for LinkedIn, YouTube, X and Facebook.',
    sign: 'horn',
    done: 'People know your name before they search.',
  },
  {
    name: 'Email marketing',
    line: 'What happens after they leave?',
    detail: 'Welcome emails, newsletters and follow-ups, written for people who asked to hear from you.',
    sign: 'mail',
  },
  {
    name: 'AI search (AEO and GEO)',
    short: 'AI search',
    line: 'Does ChatGPT know you exist?',
    detail: 'Clear answers, real facts and structured data, so AI tools can read your pages and quote them.',
    sign: 'answer',
  },
  {
    name: 'Website fixes',
    line: 'Who changes the code?',
    detail: 'I do. I was a full-stack developer first, so the audit does not end as a PDF in your inbox.',
    sign: 'spanner',
  },
];

export const tools = 'Search Console, GA4, Microsoft Clarity, Ahrefs, Semrush, Screaming Frog, PageSpeed Insights';
