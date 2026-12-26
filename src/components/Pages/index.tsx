import { Sheet } from './Sheet';
import styles from './Pages.module.css';

/** PinPoint: most of its pages had dropped out of Google's index. */
export function Pages() {
  return (
    <section className={`sheet ${styles.section}`} aria-labelledby="pages-title">
      <div className="wrap">
        <div className="head">
          <h2 id="pages-title">From 8 pages in Google to 84</h2>
          <p className="lede">
            These cards are the pages of PinPoint, a GPS camera app. A dark card is a page Google left out, so nobody
            could find it by searching. Drag the date to watch them come back.
          </p>
        </div>
        <Sheet />
        <div className="story">
          <div>
            <h3>The problem</h3>
            <p>
              In October 47 pages were in Google. It kept dropping them, and by 10 November only 8 of 90 were left. The
              pages existed. Google just didn’t think they were worth keeping.
            </p>
          </div>
          <div>
            <h3>What I did</h3>
            <p>
              I gave every use-case page its own job: its own title, problem, steps and questions. I added structured
              data and links between related pages, then asked Google to check again in Search Console.
            </p>
          </div>
          <div>
            <h3>What happened</h3>
            <p>
              84 of 104 pages were in by 16 December. The site was shown 154 times on Google in July, and 4,418 times in
              24 days of December. Clicks are still small, 34 so far, because the pages are only weeks old.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
