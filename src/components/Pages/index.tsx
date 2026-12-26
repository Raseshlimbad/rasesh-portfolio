import { pagesIndexed } from '@/data/search';
import { Sheet } from './Sheet';
import styles from './Pages.module.css';

const LAST = pagesIndexed.length - 1;

/** PinPoint: from the day the work started, with most of its pages out of Google's index. */
export function Pages() {
  return (
    <section className={`sheet ${styles.section}`} aria-labelledby="pages-title">
      <div className="wrap">
        <div className="head">
          <h2 id="pages-title">From 11 pages in Google to 84, in 24 days</h2>
          <p className="lede">
            These cards are the pages of PinPoint, a GPS camera app. A dark card is a page Google left out, so nobody
            could find it by searching. Drag the line to move through my first {LAST} days.
          </p>
        </div>
        <Sheet />
        <div className="story">
          <div>
            <h3>The problem</h3>
            <p>
              The website had been built, and that was all. Nobody was working on its search. Google had dropped most of
              it, and on the day I started only 11 of 90 pages were in.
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
              84 of 104 pages were in after 24 days. In my first 34 days the site was shown 4,733 times on Google. In the
              34 days before that it was 276. Clicks went from 5 to 41, which is still small, because the pages are only
              weeks old.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
