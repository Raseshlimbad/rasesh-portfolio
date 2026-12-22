import { ContactBand } from '@/components/ContactBand';
import { DataGut } from '@/components/DataGut';
import { JsonLd } from '@/components/JsonLd';
import { PageIntro } from '@/components/PageIntro';
import { ProjectArt } from '@/components/ProjectArt';
import { pageMetadata } from '@/config/metadata';
import { article, breadcrumbs } from '@/config/structured-data';
import { caseStudies } from '@/content/work';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './page.module.css';

export const dynamicParams = false;

export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

function findStudy(slug: string) {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  if (!study || !next) notFound();
  return { study, next };
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { study } = findStudy((await params).slug);
  return pageMetadata({
    title: study.seoTitle,
    description: study.description,
    path: `/work/${study.slug}/`,
    image: `${study.slug}.png`,
    type: 'article',
  });
}

export default async function CaseStudyPage({ params }: PageProps<'/work/[slug]'>) {
  const { study, next } = findStudy((await params).slug);
  const { slug, name, title, description, summary, published, facts, decisions, Body } = study;
  const path = `/work/${slug}/`;

  return (
    <>
      <JsonLd
        nodes={[
          article({ title, description, path, image: `/social/${slug}.png`, published }),
          breadcrumbs({ name: 'Work', path: '/work/' }, { name, path }),
        ]}
      />

      <nav className={`wrap ${styles.crumbs}`} aria-label="Breadcrumb">
        <ol role="list">
          <li>
            <Link href="/work/">Work</Link>
          </li>
          <li aria-current="page">{name}</li>
        </ol>
      </nav>

      <PageIntro heading={title}>
        <p>{summary}</p>
      </PageIntro>

      <div className={`wrap ${styles.overview}`}>
        <ProjectArt study={study} />
        <dl>
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`wrap section ${styles.story}`}>
        <div className="prose">
          <Body />
        </div>
      </div>

      <section className={styles.decisions} aria-labelledby="decisions">
        <div className="wrap section">
          <h2 id="decisions" className="settle">
            Two sides of a decision
          </h2>
          <p className="lede">
            Data finds the problem. Judgment picks the fix. Switch between them to see both.
          </p>
          <div className={styles.list}>
            {decisions.map((decision) => (
              <DataGut key={decision.question} {...decision} />
            ))}
          </div>
        </div>
      </section>

      <p className={`wrap ${styles.next}`}>
        Next project: <Link href={`/work/${next.slug}/`}>{next.title}</Link>
      </p>

      <ContactBand />
    </>
  );
}
