import { Arrow } from '../Arrow';
import { Stretch } from '../Stretch';
import { Climb } from './Climb';
import styles from './Hero.module.css';

const words = ['I get good', 'websites', 'found.'] as const;

export function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.headline}>
          <h1 id="hero-title" className={styles.title} aria-label={words.join(' ')} data-cue="Click me">
            <Stretch lines={words} wave />
          </h1>
        </div>
        <div className={styles.words}>
          <p className="lede">
            I’m Rasesh, an SEO freelancer in Ahmedabad, India. I do the SEO, the content, the social media and the
            emails, and I fix the website myself, down to the code.
          </p>
          <p className={styles.actions}>
            <a className="button" href="#contact">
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
