export const site = {
  name: 'Rasesh Limbad',
  title: 'Rasesh Limbad: freelance SEO, content and social media',
  description:
    'Freelance SEO specialist in Ahmedabad, India. Technical SEO, content and social media, with real results shown, and the website fixes done by the same person.',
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

/** Opens an email that already says what it is about. */
export const emailAbout = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const absolute = (path: string) => new URL(path, origin).href;
