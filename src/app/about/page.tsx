import { Aside } from '@/components/Aside';
import { ContactBand } from '@/components/ContactBand';
import { JsonLd } from '@/components/JsonLd';
import { PageIntro } from '@/components/PageIntro';
import { Placeholder } from '@/components/Placeholder';
import { PlaceholderArt } from '@/components/PlaceholderArt';
import { pageMetadata } from '@/config/metadata';
import { breadcrumbs, profilePage } from '@/config/structured-data';
import localFont from 'next/font/local';
import styles from './page.module.css';

/** Subset to the letters of one saying, so it weighs under 2 KB. */
const gujarati = localFont({
  src: '../../assets/fonts/anek-gujarati-saying.woff2',
  weight: '600',
  adjustFontFallback: false,
  preload: false,
});

export const metadata = pageMetadata({
  title: 'About Rasesh Limbad, SEO Freelancer in Ahmedabad',
  description:
    'Rasesh Limbad is an SEO freelancer in Ahmedabad who trained as an IT engineer and worked as a full-stack developer first. How I think and how I work.',
  path: '/about/',
  image: 'about.png',
  type: 'profile',
});

export default function AboutPage() {
  return (
    <>
      <JsonLd nodes={[profilePage('/about/'), breadcrumbs({ name: 'About', path: '/about/' })]} />

      <PageIntro heading="Hello, I’m Rasesh. I’m glad you’re here.">
        <p>
          I’m an SEO freelancer in Ahmedabad, India. I’m quiet, curious and very observant, and I
          like making something creative out of what I notice.
        </p>
      </PageIntro>

      <div className={`wrap ${styles.story}`}>
        <div className={styles.photo}>
          <PlaceholderArt art="portrait" note="a photo of Rasesh" />
        </div>
        <div className="prose">
          <h2>From code to search</h2>
          <p>
            I studied information technology in Gandhinagar, then worked as a full-stack developer.
            After that I took a career break. I’d been thinking about an MBA in marketing.
          </p>
          <p>
            I took a chance on marketing itself instead, and found more ways to communicate with
            people. I didn’t{' '}
            <Aside word="give up development">
              When I suggest a change to a website, I’m usually the one who makes it.
            </Aside>
            . I still use it.
          </p>

          <h2>How I decide</h2>
          <p>
            I stay calm and don’t hurry. The first question is always whether you need the thing at
            all. Then I look at the data, and I trust my gut when the data runs out.
          </p>
          <p>
            If I must decide without enough information, I take small steps and watch what happens.
            Think, work on it, show it, think again.
          </p>

          <h2>What I care about</h2>
          <p>
            Quality over quantity, clear communication, and a relationship that lasts beyond the
            work. I’m not trying to prove anything to anyone. I want to be skilled in my own space and
            stay curious.
          </p>
          <Placeholder>A project or idea that failed, and what Rasesh changed the next time.</Placeholder>
        </div>
      </div>

      <section className={styles.saying} aria-labelledby="saying">
        <div className="wrap section">
          <h2 id="saying">
            <span lang="gu" className={`${gujarati.className} ${styles.gujarati}`}>
              બોલે તેના બોર વેચાય
            </span>{' '}
            <span lang="gu-Latn" className={styles.latin}>
              Bole tena bor vechay
            </span>
          </h2>
          <p className="lede">
            A Gujarati saying: the one who calls out sells their berries. It’s how I explain SEO.
            Good work still has to be seen, and you get to choose what you show.
          </p>
        </div>
      </section>

      <ContactBand heading="Your turn. What are you working on?" />
    </>
  );
}
