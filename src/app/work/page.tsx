import { ContactBand } from '@/components/ContactBand';
import { JsonLd } from '@/components/JsonLd';
import { PageIntro } from '@/components/PageIntro';
import { PlaceholderArt } from '@/components/PlaceholderArt';
import { WorkRow } from '@/components/WorkRow';
import { pageMetadata } from '@/config/metadata';
import { breadcrumbs } from '@/config/structured-data';
import { caseStudies } from '@/content/work';
import { projects } from '@/data/projects';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: 'SEO and Web Development Portfolio | Rasesh Limbad',
  description:
    'SEO and web development projects by Rasesh Limbad: a website rebrand handled for search, an offline habit app, and three full-stack products.',
  path: '/work/',
  image: 'work.png',
});

export default function WorkPage() {
  return (
    <>
      <JsonLd nodes={[breadcrumbs({ name: 'Work', path: '/work/' })]} />

      <PageIntro heading="SEO work, and things I’ve built">
        <p>
          Each case study tells you what I noticed, what I changed and what I’d do differently. Where
          a result isn’t ready to publish, it says so.
        </p>
      </PageIntro>

      <div className={`wrap ${styles.cases}`}>
        {caseStudies.map((study) => (
          <WorkRow key={study.slug} study={study} heading="h2" />
        ))}
      </div>

      <section className="wrap section" aria-labelledby="products">
        <h2 id="products" className="settle">
          Full-stack products
        </h2>
        <ul role="list" className={styles.products}>
          {projects.map(({ name, kind, summary, stack, art }) => (
            <li key={name}>
              <PlaceholderArt art={art} note={`${name} on screen`} />
              <h3>{name}</h3>
              <p className={styles.kind}>{kind}</p>
              <p>{summary}</p>
              <p className={styles.stack}>{stack}</p>
            </li>
          ))}
        </ul>
      </section>

      <ContactBand />
    </>
  );
}
