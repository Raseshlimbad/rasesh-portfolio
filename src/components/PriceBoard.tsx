import { results } from '@/data/results';
import type { CSSProperties } from 'react';
import { Awning } from './Awning';
import styles from './PriceBoard.module.css';

const number = (value: number) => value.toLocaleString('en-IN');
const times = (before: number, after: number) => `${(after / before).toFixed(1)}×`;

/** The proof, before any explanation of it. */
export function PriceBoard() {
  return (
    <>
      <Awning one="gold" two="white" />
      <section className={styles.board} id="results" aria-labelledby="results-title">
        <div className="wrap">
          <div className={styles.head}>
            <h2 id="results-title">Today’s price board</h2>
            <p className="lede">
              Two products, six months. I run the SEO, content and social media for a software company and for its app,
              PinPoint.
            </p>
          </div>
          <ul role="list" className={styles.rows}>
            {results.map(({ what, site, before, after }) => (
              <li key={what + site} className={styles.row}>
                <div>
                  <h3>{what}</h3>
                  <p className={styles.site}>{site}</p>
                </div>
                <dl className={styles.pair} style={{ '--part': before.value / after.value } as CSSProperties}>
                  <div>
                    <dt>{before.when}</dt>
                    <dd>{number(before.value)}</dd>
                    <span className={styles.before} aria-hidden="true" />
                  </div>
                  <div>
                    <dt>{after.when}</dt>
                    <dd>{number(after.value)}</dd>
                    <span className={styles.after} aria-hidden="true" />
                  </div>
                </dl>
                <p className={styles.times}>{times(before.value, after.value)}</p>
              </li>
            ))}
          </ul>
          <p className={`small ${styles.source}`}>
            From Google Search Console and LinkedIn, exported on 26 December 2026. December is short: it stops at the
            24th, and it is still ahead.
          </p>
        </div>
      </section>
    </>
  );
}
