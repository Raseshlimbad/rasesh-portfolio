import type { ReactNode } from 'react';
import { Crowd } from './Crowd';
import { MonthTable } from './MonthTable';
import styles from './Street.module.css';

/** The company website as a shop: search views are people walking past, clicks are people coming in. */
export function Street({ children }: { children: ReactNode }) {
  return (
    <section className={`sheet ${styles.section}`} aria-labelledby="traffic-title">
      <div className="wrap">
        <div className="head">
          <h2 id="traffic-title">SEO moves your shop to a busier street</h2>
          <p className="lede">
            Being shown on Google is like people walking past your window. This is six months of vgdtechnologies.com. One
            figure is 50 times it was shown. The gold ones clicked, and came in.
          </p>
        </div>
      </div>
      <Crowd />
      <MonthTable />
      <div className="wrap">{children}</div>
    </section>
  );
}
