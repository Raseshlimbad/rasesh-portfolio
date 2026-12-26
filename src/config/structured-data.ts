import { absolute, site } from './site';

/** Describes only what the page itself shows. */
export function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': absolute('/#website'),
        name: site.name,
        url: absolute('/'),
        inLanguage: 'en',
        publisher: { '@id': absolute('/#person') },
      },
      {
        '@type': 'ProfilePage',
        '@id': absolute('/#page'),
        url: absolute('/'),
        name: site.title,
        isPartOf: { '@id': absolute('/#website') },
        mainEntity: {
          '@type': 'Person',
          '@id': absolute('/#person'),
          name: site.name,
          url: absolute('/'),
          jobTitle: 'SEO and Digital Marketing Executive',
          worksFor: { '@type': 'Organization', name: 'VGD Technologies', url: 'https://www.vgdtechnologies.com/' },
          address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'IN' },
          alumniOf: { '@type': 'CollegeOrUniversity', name: 'Government Engineering College, Gandhinagar' },
          knowsAbout: [
            'Technical SEO',
            'On-page SEO',
            'Off-page SEO',
            'Content strategy',
            'Social media marketing',
            'Full-stack development',
          ],
          sameAs: [site.linkedin, site.github],
        },
      },
    ],
  };
}
