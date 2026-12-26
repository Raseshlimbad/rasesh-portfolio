import { Arrow } from '../Arrow';
import styles from './Proof.module.css';
import { Tiles } from './Tiles';

/** The proof, before any explanation of it. */
export function Proof() {
  return (
    <section className={`sheet ${styles.section}`} id="results" aria-labelledby="results-title">
      <div className="wrap">
        <div className="head">
          <h2 id="results-title">What six months of work did</h2>
          <p className="lede">
            One software company and its phone app. I do the SEO, the content and the social media for both. The circles
            are drawn to scale.
          </p>
        </div>
        <Tiles />
        <div className={styles.foot}>
          <p className="small">
            Counted in Google Search Console and on LinkedIn. Month 6 is not finished: only its first 24 days are in
            here, and it is already ahead.
          </p>
          <a className="button" href="#contact">
            I want this for my website
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
