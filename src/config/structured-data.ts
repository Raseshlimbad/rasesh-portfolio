import { questions } from '@/data/questions';
import { services } from '@/data/services';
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
          jobTitle: 'Freelance SEO and digital marketing specialist',
          email: `mailto:${site.email}`,
          address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'IN' },
          alumniOf: { '@type': 'CollegeOrUniversity', name: 'Government Engineering College, Gandhinagar' },
          knowsAbout: [...services.map(({ name }) => name), 'Full-stack development'],
          makesOffer: services.map(({ name, detail }) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, description: detail },
          })),
          sameAs: [site.linkedin, site.github],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': absolute('/#questions'),
        isPartOf: { '@id': absolute('/#page') },
        mainEntity: questions.map(({ question, short, more }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: `${short} ${more}` },
        })),
      },
    ],
  };
}
