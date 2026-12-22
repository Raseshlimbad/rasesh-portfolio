import { absolute, site } from './site';

export interface Crumb {
  name: string;
  path: string;
}

export type SchemaNode = Record<string, unknown>;

const personId = absolute('/#person');

export function person(): SchemaNode {
  return {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    url: absolute('/'),
    jobTitle: 'SEO Executive',
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'IN' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Government Engineering College, Gandhinagar' },
    knowsAbout: ['Technical SEO', 'Core Web Vitals', 'Website migration', 'Full-stack development'],
    sameAs: [site.linkedin, site.github],
  };
}

export function website(): SchemaNode {
  return {
    '@type': 'WebSite',
    '@id': absolute('/#website'),
    name: site.name,
    url: absolute('/'),
    inLanguage: 'en',
    publisher: { '@id': personId },
  };
}

export function profilePage(path: string): SchemaNode {
  return {
    '@type': 'ProfilePage',
    url: absolute(path),
    mainEntity: person(),
  };
}

export function breadcrumbs(...crumbs: Crumb[]): SchemaNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  };
}

export function article(
  entry: { title: string; description: string; path: string; image: string; published: string },
): SchemaNode {
  return {
    '@type': 'Article',
    headline: entry.title,
    description: entry.description,
    image: absolute(entry.image),
    datePublished: entry.published,
    mainEntityOfPage: absolute(entry.path),
    author: { '@type': 'Person', '@id': personId, name: site.name, url: absolute('/about/') },
  };
}
