import { addressesChecked, moveGroups } from '@/data/moves';
import { Explorer } from './Explorer';
import styles from './Moves.module.css';

const all = moveGroups.flatMap(({ moves }) => moves);

/** What a rebrand does to addresses, and what keeps the visitors. */
export function Moves() {
  return (
    <section className={`sheet ${styles.section}`} aria-labelledby="moves-title">
      <div className="wrap">
        <div className="head">
          <h2 id="moves-title">{all.length} old links that still work</h2>
          <p className="lede">
            A rebrand changes addresses, and every broken one can lose a visitor. I checked all {addressesChecked}{' '}
            that Google showed for the site. {all.length} of them now forward to a new page. Each square is one of them.
          </p>
        </div>
        <Explorer />
        <details className="numbers">
          <summary>Read all {all.length} as a list</summary>
          <ul role="list" className={styles.list}>
            {all.map(({ from, to }) => (
              <li key={from}>
                <s>{from}</s> <span className="visually-hidden">is now</span> <span aria-hidden="true">→</span> {to}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
