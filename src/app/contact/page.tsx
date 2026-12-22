import { JsonLd } from '@/components/JsonLd';
import { PageIntro } from '@/components/PageIntro';
import { Placeholder } from '@/components/Placeholder';
import { pageMetadata } from '@/config/metadata';
import { site } from '@/config/site';
import { breadcrumbs } from '@/config/structured-data';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: 'Contact Rasesh Limbad | Freelance SEO Projects',
  description:
    'Tell me about your website and what’s bothering you. I take on freelance SEO projects and remote work from Ahmedabad, India.',
  path: '/contact/',
  image: 'contact.png',
});

const helpful = [
  'The address of your website',
  'What you’re worried about, or hoping for',
  'Anything you’ve already tried',
  'Your deadline, if there is one',
];

export default function ContactPage() {
  return (
    <>
      <JsonLd nodes={[breadcrumbs({ name: 'Contact', path: '/contact/' })]} />

      <PageIntro heading="Tell me about your site">
        <p>
          A few plain sentences are enough. You don’t need the right SEO words, and it’s fine if
          you’re only wondering.
        </p>
      </PageIntro>

      <div className={`wrap ${styles.ways}`}>
        <section>
          <h2>Write to me</h2>
          {site.email ? (
            <p className={styles.address}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          ) : (
            <Placeholder>The email address Rasesh chooses to make public.</Placeholder>
          )}
          <p>
            <a className="button" href={site.linkedin} rel="me">
              Message me on LinkedIn
            </a>
          </p>
          <Placeholder>How quickly Rasesh normally replies.</Placeholder>
        </section>

        <section>
          <h2>What helps me help you</h2>
          <ul>
            {helpful.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Hiring for a role?</h2>
          <p>
            My <Link href="/resume/">resume</Link> takes about 30 seconds to read. My code is on{' '}
            <a href={site.github} rel="me">
              GitHub
            </a>
            .
          </p>
        </section>
      </div>
    </>
  );
}
