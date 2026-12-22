import { JsonLd } from '@/components/JsonLd';
import { PageIntro } from '@/components/PageIntro';
import { PrintButton } from '@/components/PrintButton';
import { pageMetadata } from '@/config/metadata';
import { breadcrumbs } from '@/config/structured-data';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: 'Rasesh Limbad Resume: SEO Executive and Developer',
  description:
    'Resume of Rasesh Limbad, SEO executive in Ahmedabad with a full-stack development background. Experience, skills, projects and education.',
  path: '/resume/',
  image: 'resume.png',
});

const skills = [
  ['SEO', 'Technical, on-page, off-page and local SEO, keyword research, search intent, internal linking, Core Web Vitals'],
  ['Content', 'Content strategy, content research, competitor analysis, social media management'],
  ['Tools', 'Google Search Console, GA4, Keyword Planner, Ahrefs, Semrush, Screaming Frog'],
  ['Development', 'Next.js, React, Node.js, Express, REST APIs, WordPress, headless CMS, PostgreSQL, MongoDB, Redis'],
] as const;

export default function ResumePage() {
  return (
    <>
      <JsonLd nodes={[breadcrumbs({ name: 'Resume', path: '/resume/' })]} />

      <PageIntro heading="Resume">
        <p>
          SEO executive in Ahmedabad, India, with a full-stack development background. I can read a
          site’s codebase and catch the indexing and rendering problems inside it.
        </p>
        <p className={`${styles.actions} no-print`}>
          <PrintButton />
          <Link className="button button--quiet" href="/contact/">
            Contact me
          </Link>
        </p>
      </PageIntro>

      <div className={`wrap ${styles.sheet}`}>
        <section>
          <h2>Experience</h2>
          <div className={styles.entries}>
            <article>
              <h3>SEO Executive, VGD Technologies</h3>
              <p className={styles.meta}>Ahmedabad. July 2026 to present</p>
              <ul>
                <li>Audited URL migrations, redirects and on-page elements through a full website rebrand.</li>
                <li>Run technical SEO audits: crawling, indexing, site structure, canonical links, JavaScript rendering and structured data.</li>
                <li>Turn keyword and search-intent research into titles, page structure, service pages and internal links.</li>
                <li>Watch technical health in Search Console, GA4, PageSpeed Insights, Ahrefs, Semrush and Screaming Frog.</li>
                <li>Plan content, and manage the Google Business Profile, social and off-page work.</li>
              </ul>
            </article>
            <article>
              <h3>Full-Stack Developer, Codage Habitation</h3>
              <p className={styles.meta}>Ahmedabad. 2025 <span data-placeholder>Exact dates and title to confirm</span></p>
              <ul>
                <li>Led an in-house project from planning and architecture to testing and release.</li>
                <li>Built and maintained live web applications with Next.js, React, Node.js, PostgreSQL, MongoDB, Redis and Socket.io.</li>
                <li>Set up server rendering, clean URLs and a headless CMS with search in mind.</li>
              </ul>
            </article>
            <article>
              <h3>Web Developer Intern, TatvaSoft</h3>
              <p className={styles.meta}>Ahmedabad. Summer 2024 <span data-placeholder>Exact dates to confirm</span></p>
              <ul>
                <li>Built REST APIs and features with .NET, Angular and PostgreSQL in an Agile team.</li>
              </ul>
            </article>
          </div>
        </section>

        <section>
          <h2>Skills</h2>
          <dl className={styles.entries}>
            {skills.map(([name, list]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Projects</h2>
          <div className={styles.entries}>
            <p>
              <Link href="/work/kanso-habit-app/">Kanso</Link>, an offline habit and journaling app in Flutter,
              built with AI assistance. PresAI, Aivora and EventLo, three{' '}
              <Link href="/work/#products">full-stack products</Link>.
            </p>
          </div>
        </section>

        <section>
          <h2>Education</h2>
          <div className={styles.entries}>
            <article>
              <h3>B.E. Information Technology</h3>
              <p className={styles.meta}>Government Engineering College, Gandhinagar. 2021 to 2025. CGPA 8.30</p>
            </article>
            <article>
              <h3>SEO certification, HubSpot Academy</h3>
              <p className={styles.meta}>May 2026</p>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
