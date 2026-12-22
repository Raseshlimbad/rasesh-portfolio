import type { CaseStudy } from '@/content/work';
import Link from 'next/link';
import { ProjectArt } from './ProjectArt';
import styles from './WorkRow.module.css';

export function WorkRow({ study, heading: Heading = 'h3' }: { study: CaseStudy; heading?: 'h2' | 'h3' }) {
  return (
    <article className={styles.row}>
      <div className={styles.art}>
        <ProjectArt study={study} />
      </div>
      <div className={styles.text}>
        <Heading className="settle">
          <Link href={`/work/${study.slug}/`}>{study.title}</Link>
        </Heading>
        <p className={styles.name}>{study.name}</p>
        <p>{study.summary}</p>
      </div>
    </article>
  );
}
