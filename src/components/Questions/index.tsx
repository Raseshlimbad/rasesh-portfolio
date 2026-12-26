import { questions } from '@/data/questions';
import styles from './Questions.module.css';

/** Questions people type before they hire someone, in the shape a search page gives them. */
export function Questions() {
  return (
    <section className={`sheet ${styles.section}`} id="questions" aria-labelledby="questions-title">
      <div className={`wrap ${styles.columns}`}>
        <div className={styles.side}>
          <h2 id="questions-title">People also ask</h2>
          <p className="lede">
            Short answers first. SEO, AEO, GEO and SXO are four names for the same wish: to be found, to be quoted, and to
            be worth the visit.
          </p>
          <svg viewBox="0 0 200 200" aria-hidden="true" className={styles.glass}>
            <path d="M128 128l46 46" stroke="currentColor" strokeWidth="24" strokeLinecap="round" />
            <circle cx="84" cy="84" r="62" className={styles.lens} />
            <path
              d="M66 68c0-26 38-26 38-2 0 16-19 16-19 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <circle cx="85" cy="116" r="7.5" fill="currentColor" />
          </svg>
        </div>
        <div className={styles.list}>
          {questions.map(({ question, short, more, source }, index) => (
            <details key={question} open={index === 0}>
              <summary>
                <h3>{question}</h3>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </summary>
              <div className={styles.answer}>
                <p>
                  <strong>{short}</strong> {more}
                </p>
                {source && (
                  <p className="small">
                    Source: <a href={source.href}>{source.label}</a>
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
