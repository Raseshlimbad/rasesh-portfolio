import type { ReactNode } from 'react';
import { Player } from './Player';
import styles from './Tune.module.css';

/** The company website: six months of search, drawn as bars and played as a tune. */
export function Tune({ children }: { children: ReactNode }) {
  return (
    <section className={`sheet ${styles.section}`} aria-labelledby="traffic-title">
      <div className="wrap">
        <div className="head">
          <h2 id="traffic-title">Hear a website get noticed</h2>
          <p className="lede">
            Every bar is one day of vgdtechnologies.com on Google. The taller the bar, the more often it was shown. Press
            play and listen to it climb.
          </p>
        </div>
      </div>
      <Player />
      <div className="wrap">{children}</div>
    </section>
  );
}
