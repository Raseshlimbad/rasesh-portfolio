import { services, tools } from '@/data/services';
import { Arrow } from '../Arrow';
import { SignDrawing } from './SignDrawing';
import styles from './Services.module.css';

/** What a client can hire. The cards are dealt from one deck as the section scrolls in. */
export function Services() {
  return (
    <section className={`sheet ${styles.section}`} id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="head">
          <h2 id="services-title">Eight services, one person to call</h2>
          <p className="lede">
            Usually the SEO, the writing, the posting, the emails and the code are five people and a lot of meetings.
            Take one, or all of it.
          </p>
        </div>
        <ul role="list" className={styles.cards}>
          {services.map(({ name, short = name, line, detail, sign }) => (
            <li key={name} data-sign={sign}>
              <div className={styles.card} data-lean="">
                <SignDrawing sign={sign} />
                <h3>{name}</h3>
                <p className={styles.line}>{line}</p>
                <p>{detail}</p>
                <a className={styles.ask} href="#contact" data-topic={short}>
                  Ask about {/^[A-Z]{2}/.test(short) ? short : short[0].toLowerCase() + short.slice(1)}
                  <Arrow />
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="small">Tools I use: {tools}.</p>
      </div>
    </section>
  );
}
