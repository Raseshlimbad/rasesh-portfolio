import styles from './Story.module.css';

/** The company website: what was wrong, what was done and what came of it. */
export function Story() {
  return (
    <>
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
            I audited the old addresses, redirects, titles, headings, internal links, sitemap and structured data. Then I
            researched what buyers type, and planned service, location, hiring and blog pages around it.
          </p>
        </div>
        <div>
          <h3>What happened</h3>
          <p>
            Search held through the move, then climbed. The first 24 days of month 6 brought 3.7 times the views of the
            whole of month 1. In Google’s sample of 1,000 searches, 972 don’t mention the company’s name at all.
          </p>
        </div>
      </div>
      <details className={styles.odd}>
        <summary>One number got worse. Want to see it?</summary>
        <p>
          The average position slipped from 8 in month 1 to 23 in month 6. That sounds bad, and I would rather tell you
          than have you find it. My reading: at first the site mostly appeared for its own name, which is easy to win.
          Now it also appears for hundreds of harder searches, further down the page. Those are the next ones to move up.
        </p>
      </details>
    </>
  );
}
