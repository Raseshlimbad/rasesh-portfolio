import { Player } from './Player';
import styles from './Tune.module.css';

/** The company website: six months of search, drawn as bars and played as a tune. */
export function Tune() {
  return (
    <section className={`sheet ${styles.section}`} aria-labelledby="tune-title">
      <div className="wrap">
        <div className="head">
          <h2 id="tune-title">Hear a website get noticed</h2>
          <p className="lede">
            Every bar is one day of vgdtechnologies.com on Google. The taller the bar, the more often it was shown. Press
            play and listen to it climb.
          </p>
        </div>
      </div>
      <Player />
      <div className="wrap">
        <div className="story">
          <div>
            <h3>The problem</h3>
            <p>
              The company was rebranding its website. New addresses, new pages. Do that carelessly and Google forgets who
              you are. And most of the people who clicked were already typing the company’s name.
            </p>
          </div>
          <div>
            <h3>What I did</h3>
            <p>
              I audited the old addresses, redirects, titles, headings, internal links, sitemap and structured data. Then
              I researched what buyers type, and planned service, location, hiring and blog pages around it.
            </p>
          </div>
          <div>
            <h3>What happened</h3>
            <p>
              Search held through the move, then climbed. December’s first 24 days brought 3.7 times July’s impressions.
              In Google’s sample of 1,000 searches, 972 don’t mention the company’s name at all.
            </p>
          </div>
        </div>
        <details className={styles.odd}>
          <summary>One number got worse. Want to see it?</summary>
          <p>
            The average position slipped from 8 in July to 23 in December. That sounds bad, and I would rather tell you
            than have you find it. My reading: in July the site mostly appeared for its own name, which is easy to win.
            Now it also appears for hundreds of harder searches, further down the page. Those are the next ones to move
            up.
          </p>
        </details>
      </div>
    </section>
  );
}
