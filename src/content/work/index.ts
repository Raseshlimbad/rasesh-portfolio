import type { ArtName } from '@/components/PlaceholderArt';
import type { MDXContent } from 'mdx/types';
import KansoHabitApp from './kanso-habit-app.mdx';
import WebsiteRebrandSeo from './website-rebrand-seo.mdx';

export interface Decision {
  question: string;
  data: string;
  gut: string;
  /** True while the two answers are dummy text. */
  placeholder: boolean;
}

export interface CaseStudy {
  /** Last part of the address, /work/<slug>/. */
  slug: string;
  name: string;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  published: string;
  art: ArtName;
  artNote: string;
  facts: readonly { label: string; value: string }[];
  decisions: readonly Decision[];
  Body: MDXContent;
}

/** In display order. The story of each project is in the .mdx file next to this one. */
export const caseStudies: readonly CaseStudy[] = [
  {
    slug: 'website-rebrand-seo',
    name: 'VGD Technologies',
    title: 'Keeping search traffic safe through a rebrand',
    seoTitle: 'Website Rebrand SEO Case Study: VGD Technologies',
    description:
      'How I handled URL changes, redirects and on-page checks during VGD Technologies’ full website rebrand, as the person doing both the SEO and the fixes.',
    summary:
      'A full website rebrand changes addresses, pages and words at once. I audited the URL migration, the redirects and the on-page elements so the site stayed findable.',
    published: '2026-12-23',
    art: 'redirects',
    artNote: 'old and new addresses, or Search Console before and after',
    facts: [
      { label: 'My role', value: 'SEO executive, in-house' },
      {
        label: 'What I did',
        value: 'Migration audit, redirects, on-page checks, direct website changes',
      },
      {
        label: 'Tools',
        value: 'Search Console, GA4, Screaming Frog, Ahrefs, Semrush, PageSpeed Insights',
      },
    ],
    decisions: [
      {
        question: 'Which pages should move first?',
        data: 'What the numbers showed about which pages mattered most. Needs the real Search Console export.',
        gut: 'What the numbers could not show, and the call Rasesh made. Needs Rasesh’s own account.',
        placeholder: true,
      },
      {
        question: 'Which old pages were worth keeping?',
        data: 'Clicks, links and overlaps for the pages in question. Needs real figures.',
        gut: 'Why a page stayed or went when the figures were not clear. Needs Rasesh’s own account.',
        placeholder: true,
      },
    ],
    Body: WebsiteRebrandSeo,
  },
  {
    slug: 'kanso-habit-app',
    name: 'Kanso',
    title: 'A quiet app for habits, ideas and journaling',
    seoTitle: 'Kanso Case Study: An Offline Habit App in Flutter',
    description:
      'Kanso is an offline Android app for habits, ideas and journaling, built in Flutter with AI assistance. The thinking behind a calm product.',
    summary:
      'Kanso keeps habits, ideas and a journal on your phone, with no connection needed. I built it for my own use, with AI assistance, and made it as calm as I could.',
    published: '2026-12-23',
    art: 'phone',
    artNote: 'Kanso’s home screen, or a short recording',
    facts: [
      { label: 'My role', value: 'Product decisions, design and build, with AI-assisted code' },
      { label: 'Platform', value: 'Android, works offline' },
      { label: 'Status', value: 'In personal use. Public release is on hold' },
    ],
    decisions: [
      {
        question: 'Should it work offline?',
        data: 'What Rasesh observed about how and when they used it. Needs a real example.',
        gut: 'Why offline felt right for something this personal. Needs Rasesh’s own account.',
        placeholder: true,
      },
      {
        question: 'What should be left out?',
        data: 'Features that were tried and barely used. Needs a real example.',
        gut: 'The feature Rasesh removed even though it worked. Needs Rasesh’s own account.',
        placeholder: true,
      },
    ],
    Body: KansoHabitApp,
  },
];
