import { addressesChecked, moveGroups } from '@/data/moves';
import styles from './Moves.module.css';

const GAP = 7;
const GROUP_GAP = 22;
const all = moveGroups.flatMap(({ moves }) => moves);

/** Old addresses on the left, their new homes on the right, grouped the same way. */
function strands() {
  let y = 6;
  return moveGroups.map(({ moves }) => {
    const homes = [...new Set(moves.map(({ to }) => to))].sort();
    const height = (moves.length - 1) * GAP;
    const top = y;
    y += height + GROUP_GAP;
    const homeAt = (to: string) =>
      top + (homes.length === 1 ? height / 2 : (homes.indexOf(to) / (homes.length - 1)) * height);
    return moves.map(({ to }, index) => {
      const from = top + index * GAP;
      const end = homeAt(to);
      return `M0 ${from}C420 ${from} 580 ${end.toFixed(1)} 1000 ${end.toFixed(1)}`;
    });
  });
}

const groups = strands();
const height = (all.length - moveGroups.length) * GAP + (moveGroups.length - 1) * GROUP_GAP + 12;

/** What a rebrand does to addresses, and what keeps the visitors. */
export function Moves() {
  return (
    <section className={styles.section} aria-labelledby="moves-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="moves-title">{all.length} pages moved house. The post still arrives.</h2>
          <p className="lede">
            A rebrand changes addresses. I checked all {addressesChecked} that Google showed for the site: {all.length}{' '}
            of them now forward to a new home with a permanent redirect, so old links still work.
          </p>
        </div>
        <div className={styles.map}>
          <fieldset className="tabs">
            <legend className="visually-hidden">Pages to follow</legend>
            <label>
              <input type="radio" name="moves" value="all" defaultChecked />
              All {all.length}
            </label>
            {moveGroups.map(({ name, moves }, index) => (
              <label key={name}>
                <input type="radio" name="moves" value={index} />
                {name}, {moves.length}
              </label>
            ))}
          </fieldset>
          <div className={styles.ends} aria-hidden="true">
            <span>Old address</span>
            <span>New home</span>
          </div>
          <svg viewBox={`0 0 1000 ${height}`} preserveAspectRatio="none" aria-hidden="true">
            {groups.map((paths, index) => (
              <path key={index} data-group={index} d={paths.join('')} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        </div>
        <details className="numbers">
          <summary>Read all {all.length} moves</summary>
          <ul role="list" className={styles.list}>
            {all.map(({ from, to }) => (
              <li key={from}>
                <s>{from}</s> <span aria-label="now at">→</span> {to}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
