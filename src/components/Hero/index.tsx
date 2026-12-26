import { emailAbout } from '@/config/site';
import { Arrow } from '../Arrow';
import { Stretch } from '../Stretch';
import { Climb } from './Climb';
import styles from './Hero.module.css';

const words = ['I get good', 'websites', 'found.'] as const;

export function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={`wrap ${styles.grid}`}>
        <h1 id="hero-title" className={styles.title} aria-label={words.join(' ')}>
          <Stretch lines={words} wave />
        </h1>
        <div className={styles.words}>
          <p className="lede">
            I’m Rasesh, a freelance SEO, content and social media specialist in Ahmedabad, India. I find what is holding
            your website back, and I fix it myself, down to the code.
          </p>
          <p className={styles.actions}>
            <a className="button" href={emailAbout('My website')}>
              Tell me about your website
              <Arrow />
            </a>
            <a className="button plain" href="#results">
              See the results
            </a>
          </p>
        </div>
        <Climb />
      </div>
    </section>
  );
}
