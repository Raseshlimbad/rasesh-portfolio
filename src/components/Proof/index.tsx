import { emailAbout } from '@/config/site';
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
            One software company and its app. I do the SEO, the content and the social media for both. The circles are
            drawn to scale.
          </p>
        </div>
        <Tiles />
        <div className={styles.foot}>
          <p className="small">
            From Google Search Console and LinkedIn, exported on 26 December 2026. December is short: it stops at the
            24th, and it is still ahead.
          </p>
          <a className="button" href={emailAbout('Results like these for my website')}>
            I want this for my website
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
