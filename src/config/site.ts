export const site = {
  name: 'Rasesh Limbad',
  city: 'Ahmedabad',
  country: 'India',
  /** Not public yet. Set it here and every contact link picks it up. */
  email: null as string | null,
  linkedin: 'https://www.linkedin.com/in/rasesh-limbad/',
  github: 'https://github.com/Raseshlimbad',
};

/** Public address, used for canonical links, the sitemap and social images. */
export const origin = new URL(process.env.SITE_URL ?? 'http://localhost:3000');

/** Only the production build may be indexed. */
export const indexable = process.env.SITE_INDEXABLE === 'true';

export const absolute = (path: string) => new URL(path, origin).href;
