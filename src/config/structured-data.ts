import { site } from './site';

export interface Crumb {
  name: string;
  path: string;
}

type Node = Record<string, unknown>;

const personId = (origin: URL) => new URL('/#person', origin).href;

export function person(origin: URL): Node {
  return {
    '@type': 'Person',
    '@id': personId(origin),
    name: site.name,
    url: new URL('/', origin).href,
    jobTitle: 'SEO Executive',
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'IN' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Government Engineering College, Gandhinagar' },
    knowsAbout: ['Technical SEO', 'Core Web Vitals', 'Website migration', 'Full-stack development'],
    sameAs: [site.linkedin, site.github],
  };
}

export function website(origin: URL): Node {
  return {
    '@type': 'WebSite',
    '@id': new URL('/#website', origin).href,
    name: site.name,
    url: new URL('/', origin).href,
    inLanguage: 'en',
    publisher: { '@id': personId(origin) },
  };
}

export function profilePage(origin: URL, path: string): Node {
  return {
    '@type': 'ProfilePage',
    url: new URL(path, origin).href,
    mainEntity: person(origin),
  };
}

export function breadcrumbs(origin: URL, crumbs: readonly Crumb[]): Node {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, origin).href,
    })),
  };
}

export function article(
  origin: URL,
  entry: { title: string; description: string; path: string; image: string; published: Date },
): Node {
  return {
    '@type': 'Article',
    headline: entry.title,
    description: entry.description,
    image: new URL(entry.image, origin).href,
    datePublished: entry.published.toISOString(),
    mainEntityOfPage: new URL(entry.path, origin).href,
    author: { '@type': 'Person', '@id': personId(origin), name: site.name, url: new URL('/about/', origin).href },
  };
}

export const graph = (nodes: Node[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
