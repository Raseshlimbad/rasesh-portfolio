export const site = {
  name: 'Rasesh Limbad',
  title: 'Rasesh Limbad: SEO, content and social media, Ahmedabad',
  description:
    'SEO and digital marketing from Ahmedabad, India: technical SEO, on-page, off-page, content and social media, with the results shown and the code fixed by the same person.',
  city: 'Ahmedabad',
  /** Not public yet. Set it here and the contact section picks it up. */
  email: null as string | null,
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
