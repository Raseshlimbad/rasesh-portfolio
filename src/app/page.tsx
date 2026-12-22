import { Aside } from '@/components/Aside';
import { ContactBand } from '@/components/ContactBand';
import { JsonLd } from '@/components/JsonLd';
import { NoticingLens } from '@/components/NoticingLens';
import { PencilRing } from '@/components/PencilRing';
import { WorkRow } from '@/components/WorkRow';
import { pageMetadata } from '@/config/metadata';
import { person, website } from '@/config/structured-data';
import { caseStudies } from '@/content/work';
import { services } from '@/data/services';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: 'Rasesh Limbad | Freelance Technical SEO Consultant, India',
  description:
    'Freelance technical SEO from someone who can read your code. I find what holds your website back in search, then fix it myself. Based in Ahmedabad, India.',
  path: '/',
  image: 'home.png',
});

export default function HomePage() {
  return (
    <>
      <JsonLd nodes={[website(), person()]} />

      <header className={`wrap ${styles.hero}`}>
        <h1>
          I find what holds your website back in search, then I <PencilRing>fix it.</PencilRing>
        </h1>
        <div className={styles.offer}>
          <p className="lede">
            I’m Rasesh, a freelance technical SEO consultant in Ahmedabad, India. I trained as a
            developer, so the person who spots the problem is also the person who changes the code.
          </p>
          <p className={styles.actions}>
            <Link className="button" href="/contact/">
              Tell me about your site
            </Link>
            <Link className="button button--quiet" href="/work/">
              See my work
            </Link>
          </p>
        </div>
      </header>

      <section className={`wrap ${styles.look}`} aria-labelledby="look">
        <div className={styles.lookIntro}>
          <h2 id="look">Look closer</h2>
          <p className="lede">This is a made-up shop page. It seems fine at first.</p>
        </div>
        <NoticingLens />
      </section>

      <section className="wrap section" aria-labelledby="services">
        <h2 id="services" className="settle">
          What I can fix for you
        </h2>
        <ul role="list" className={styles.services}>
          {services.map(({ id, name, short }) => (
            <li key={id}>
              <h3>
                <Link href={`/services/#${id}`}>{name}</Link>
              </h3>
              <p>{short}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`wrap section ${styles.work}`} aria-labelledby="work">
        <h2 id="work" className="settle">
          Two projects, start to finish
        </h2>
        {caseStudies.map((study) => (
          <WorkRow key={study.slug} study={study} />
        ))}
        <p>
          <Link href="/work/">All projects</Link>
        </p>
      </section>

      <section className={styles.person}>
        <div className={`wrap section ${styles.personInner}`}>
          <h2 className="settle">Quiet at first. Paying attention the whole time.</h2>
          <div className="prose">
            <p>
              People close to me say I’m{' '}
              <Aside word="quiet">
                At first, people can read my silence as rude. I’m simply observing.
              </Aside>{' '}
              and caring, and that I remember tiny things. It helps in this work, where a tiny thing
              is often the whole problem.
            </p>
            <p>
              I start with three questions. What is this product for? What do its people want? How do
              they think? Tactics come after that.
            </p>
            <p>
              If I think an idea won’t work, I’ll{' '}
              <Aside word="tell you">
                I explain why, with data and experience, and give you time to think. The decision
                stays yours.
              </Aside>{' '}
              before you spend money on it.
            </p>
            <p>
              <Link href="/about/">More about me</Link>
            </p>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
