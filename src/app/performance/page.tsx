import { JsonLd } from '@/components/JsonLd';
import { PageIntro } from '@/components/PageIntro';
import { VisitTable } from '@/components/VisitTable';
import { pageMetadata } from '@/config/metadata';
import { breadcrumbs } from '@/config/structured-data';
import { fixes } from '@/data/fixes';
import styles from './page.module.css';

const heading = 'How this site performs';

export const metadata = pageMetadata({
  title: 'How This Site Performs: Speed, Weight and Fixes',
  description:
    'Live speed and page weight for this website, measured in your own browser against Google’s Core Web Vitals limits, with a list of what was fixed.',
  path: '/performance/',
  image: 'performance.png',
});

export default function PerformancePage() {
  return (
    <>
      <JsonLd nodes={[breadcrumbs({ name: heading, path: '/performance/' })]} />

      <PageIntro heading={heading}>
        <p>
          An SEO person’s own site should pass their own checks. These figures come from your
          browser, for this visit. They stay on your device.
        </p>
      </PageIntro>

      <section className="wrap" aria-labelledby="visit">
        <h2 id="visit" className={styles.heading}>
          Your visit, right now
        </h2>
        <VisitTable />
        <p className={styles.note}>
          The first three limits are Google’s “good” thresholds for Core Web Vitals. The size limit
          is my own. Google judges a site on many real visits, so one visit is only a hint.
        </p>
      </section>

      <section className="wrap section" aria-labelledby="fixed">
        <h2 id="fixed" className={`settle ${styles.heading}`}>
          What was fixed here
        </h2>
        <ol role="list" className={styles.fixes}>
          {fixes.map(({ found, fix }) => (
            <li key={found}>
              <h3>{found}</h3>
              <p>{fix}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
