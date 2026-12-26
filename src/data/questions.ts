export interface Question {
  question: string;
  /** The answer on its own, for people in a hurry and for anything that quotes one line. */
  short: string;
  more: string;
  source?: { label: string; href: string };
}

/** Real questions people type, each answered in its first line. The page and the structured data both read this. */
export const questions: readonly Question[] = [
  {
    question: 'What does an SEO freelancer do?',
    short: 'I help your website show up when people search for what you sell.',
    more: 'That means making sure Google can open every page, writing pages that answer real questions, earning mentions from other websites, and fixing what is broken. With me, the audit, the writing and the code changes come from one person.',
  },
  {
    question: 'Should I hire an SEO freelancer or an SEO company?',
    short: 'Hire a freelancer when you want to talk to the person doing the work.',
    more: 'An SEO company fits better when you need many people at once. I work alone, so you deal with one person from the first look to the last fix. If a job is too big for me, I will say so.',
  },
  {
    question: 'How much does SEO cost?',
    short: 'It depends on how big the website is, how much is broken and how much needs writing.',
    more: 'Send me the address and I will look at it first. You get a clear list of jobs with a price before any work starts, and you can take one job or all of them.',
  },
  {
    question: 'How long does SEO take to work?',
    short: 'Weeks for the first signs, and months for real traffic.',
    more: 'Google says some changes show in a few hours and others take several months. On PinPoint, an app website I work on, Google went from 11 pages to 84 in 24 days, and the clicks are only starting to follow.',
    source: {
      label: 'Google’s SEO starter guide',
      href: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
    },
  },
  {
    question: 'Can you promise first place on Google?',
    short: 'No, and neither can anyone else.',
    more: 'Google says nobody can guarantee a number one ranking, and tells you to find someone else if they try. What I can promise is the work, and the real numbers afterwards, including the ones that got worse.',
    source: {
      label: 'Google’s advice on hiring an SEO',
      href: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo',
    },
  },
  {
    question: 'Why is my website not showing on Google?',
    short:
      'Usually Google has not found the page, something blocks it, or the page says too little to be worth keeping.',
    more: 'Try this: search for site: followed by your address. If your pages are missing, it is a technical or content problem. If they are there, Google knows them, and the work is to make them better than the pages above.',
  },
  {
    question: 'How do I show up in ChatGPT and Google’s AI answers?',
    short: 'Be easy to find, easy to understand and worth quoting.',
    more: 'Google says its AI answers come from its normal search index and need no special files. So I work on clear answers, real facts, clean structure and mentions on other websites. People call this AEO or GEO. It is good SEO, with being quoted as the goal.',
    source: {
      label: 'Google’s guide to AI features in Search',
      href: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
    },
  },
  {
    question: 'Do you also do content writing, social media and email marketing?',
    short: 'Yes, and they work better together.',
    more: 'I write service pages and blog posts, plan and make LinkedIn posts and short videos, and write welcome emails and newsletters. One good answer can be a page, a post and an email.',
  },
  {
    question: 'Do I need an SEO expert in Ahmedabad, or can we work online?',
    short: 'Online works well, wherever you are.',
    more: 'I live in Ahmedabad and can work with you by email and calls. If your shop or office is here too, being nearby helps with local search, such as your Google Business Profile and pages about your area.',
  },
  {
    question: 'Is SEO worth it for a small business?',
    short: 'Yes, if people already search for what you sell and you can wait a few months.',
    more: 'If you need customers this week, ads are faster, and I would tell you that. SEO is slower to start, but a good page can keep bringing people after the work is paid for.',
  },
];
