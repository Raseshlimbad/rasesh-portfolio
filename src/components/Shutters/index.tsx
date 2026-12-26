import { Street } from './Street';
import styles from './Shutters.module.css';

/** PinPoint: most of its pages had dropped out of Google's index. */
export function Shutters() {
  return (
    <section className={styles.section} aria-labelledby="shutters-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="shutters-title">Nobody buys from a closed shop</h2>
          <p className="lede">
            PinPoint is my company’s GPS camera app. Each shop here is one page of its website. If the shutter is down,
            Google has left that page out, and nobody can find it by searching.
          </p>
        </div>
        <Street />
        <div className={styles.story}>
          <div>
            <h3>The problem</h3>
            <p>
              In October 47 pages were open. Google kept closing them, and by 10 November only 8 of 90 were left. The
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
              84 of 104 pages were open by 16 December. The site was shown 154 times on Google in July, and 4,418 times
              in 24 days of December. Clicks are still small, 34 so far, because the pages are only weeks old.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
