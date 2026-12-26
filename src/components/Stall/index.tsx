import { Cart } from './Cart';
import styles from './Stall.module.css';

/** The opening: who this is, and the saying the whole page is built on. */
export function Stall() {
  return (
    <section className={styles.stall} aria-labelledby="stall-title">
      <div className={`wrap ${styles.words}`}>
        <h1 id="stall-title" className={styles.title} aria-label="I get good websites heard.">
          I get good websites{' '}
          <span className={styles.shout}>
            {'heard.'.split('').map((letter, index) => (
              <span key={index} style={{ '--i': index } as React.CSSProperties}>
                {letter}
              </span>
            ))}
          </span>
        </h1>
        <div className={styles.intro}>
          <p className="lede">
            I’m Rasesh. I do SEO, content and social media in Ahmedabad, and I fix the code myself.
          </p>
          <p className={styles.saying}>
            Here we say <i lang="gu-Latn">bole tena bor vechay</i>: the seller who calls out sells the berries.
          </p>
          <p>
            <a className="button" href="#results">
              See the results
            </a>
          </p>
        </div>
      </div>
      <Cart />
    </section>
  );
}
