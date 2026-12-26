export const site = {
  name: 'Rasesh Limbad',
  title: 'SEO Freelancer in Ahmedabad, India | Rasesh Limbad',
  description:
    'Freelance SEO, content writing, social media and email marketing by Rasesh Limbad in Ahmedabad, India. Real results shown, and one person who does the work.',
  city: 'Ahmedabad',
  email: 'raseshlimbad.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rasesh-limbad/',
  github: 'https://github.com/Raseshlimbad',
  /** Set to true once the companies have agreed to the figures being public. */
  figuresApproved: false,
};

/** Public address, used for canonical links, the sitemap and social images. */
export const origin = new URL(process.env.SITE_URL ?? 'http://localhost:3000');

/** Only the production build may be indexed. */
export const indexable = process.env.SITE_INDEXABLE === 'true';

export const absolute = (path: string) => new URL(path, origin).href;
