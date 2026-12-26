import { services, tools } from '@/data/services';
import { SignDrawing } from './SignDrawing';
import styles from './Services.module.css';

/** What a client can hire, hung up like painted shop signs. */
export function Services() {
  return (
    <section className={styles.section} id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="services-title">One person, the whole stall</h2>
          <p className="lede">
            Usually the audit, the writing, the posting and the code are four people and three meetings. Here it is me.
          </p>
        </div>
        <ul role="list" className={styles.signs}>
          {services.map(({ name, line, detail, sign }) => (
            <li key={name} data-sign={sign}>
              <div className={styles.board}>
                <SignDrawing sign={sign} />
                <h3>{name}</h3>
                <p className={styles.line}>{line}</p>
                <p className="small">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={`small ${styles.tools}`}>In the toolbox: {tools}.</p>
      </div>
    </section>
  );
}
