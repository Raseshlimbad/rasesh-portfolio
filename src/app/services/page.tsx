import { ContactBand } from '@/components/ContactBand';
import { JsonLd } from '@/components/JsonLd';
import { PageIntro } from '@/components/PageIntro';
import { Placeholder } from '@/components/Placeholder';
import { pageMetadata } from '@/config/metadata';
import { breadcrumbs } from '@/config/structured-data';
import { services } from '@/data/services';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: 'Technical SEO Services: Audits, Fixes, Core Web Vitals',
  description:
    'Technical SEO services with the fixes included: audits, indexing errors, Core Web Vitals, website migrations and on-page SEO. By a consultant in India.',
  path: '/services/',
  image: 'services.png',
});

const steps = [
  { name: 'Look', text: 'I read your site, its code and its Search Console before I suggest anything.' },
  { name: 'Agree', text: 'You get a short list in plain words, in order of importance. You choose what goes ahead.' },
  { name: 'Fix', text: 'I make the changes, or work beside your developer if you have one.' },
  { name: 'Check', text: 'We look at what changed. If something didn’t work, I’ll say so and try again.' },
];

const questions = [
  {
    question: 'Can you guarantee a first place on Google?',
    answer: 'No, and nobody honestly can. I can remove what’s holding your pages back and show you what changed.',
  },
  {
    question: 'How soon will I see a difference?',
    answer:
      'Speed improves as soon as a fix is live. Search takes longer, because Google has to visit the pages again. It’s usually weeks or months.',
  },
  {
    question: 'Do you need access to my website?',
    answer: 'For an audit, access to Search Console and analytics is enough. For fixes, I need a way to change the site, ideally a test copy first.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd nodes={[breadcrumbs({ name: 'Services', path: '/services/' })]} />

      <PageIntro heading="Technical SEO services, with the fixes included">
        <p>
          Many audits end as a document. Mine ends with your website changed. I read the code, make
          the changes and check that they worked.
        </p>
      </PageIntro>

      <div className="wrap">
        {services.map(({ id, name, when, work }) => (
          <section key={id} id={id} className={styles.service} aria-labelledby={`${id}-name`}>
            <h2 id={`${id}-name`} className="settle">
              {name}
            </h2>
            <div className={styles.detail}>
              <p className={styles.when}>{when}</p>
              <ul>
                {work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className={styles.how}>
        <div className="wrap section">
          <h2 className="settle">How we’d work together</h2>
          <ol role="list" className={styles.steps}>
            {steps.map(({ name, text }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`wrap section ${styles.split}`}>
        <h2 className="settle">What it costs</h2>
        <div className="prose">
          <Placeholder>
            Starting price or day rate, what it includes, and the smallest project Rasesh takes on.
          </Placeholder>
          <p>You’ll have a price and a scope in writing before any work starts.</p>
        </div>
      </section>

      <section className={`wrap ${styles.split} ${styles.questions}`}>
        <h2 className="settle">Fair questions</h2>
        <dl>
          {questions.map(({ question, answer }) => (
            <div key={question}>
              <dt>{question}</dt>
              <dd>{answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ContactBand heading="Not sure which one you need?" />
    </>
  );
}
