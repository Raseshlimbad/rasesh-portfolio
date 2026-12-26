'use client';

import { results } from '@/data/results';
import { calm } from '@/lib/motion';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Count } from '../Count';
import styles from './Proof.module.css';

const times = (before: number, after: number) => `${(after / before).toFixed(1)}×`;

export function Tiles() {
  const [now, setNow] = useState(true);
  const grid = useRef<HTMLUListElement>(null);
  const touched = useRef(false);

  // Starts at the beginning and grows the first time the results are on screen.
  useEffect(() => {
    if (calm()) return;
    setNow(false);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        timer = setTimeout(() => !touched.current && setNow(true), 450);
      },
      { rootMargin: '0px 0px -45% 0px' },
    );
    watch.observe(grid.current!);
    return () => {
      watch.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const pick = (next: boolean) => {
    touched.current = true;
    setNow(next);
  };

  return (
    <>
      <fieldset className={styles.switch}>
        <legend className="visually-hidden">Which numbers to show</legend>
        {[false, true].map((after) => (
          <label key={String(after)}>
            <input type="radio" name="when" checked={now === after} onChange={() => pick(after)} />
            {after ? 'Now' : 'Before'}
          </label>
        ))}
      </fieldset>
      <ul role="list" className={styles.tiles} ref={grid} data-now={now || undefined}>
        {results.map(({ what, site, before, after }) => {
          const shown = now ? after : before;
          return (
            <li
              key={what + site}
              style={{ '--share': Math.sqrt(before.value / after.value) } as CSSProperties}
              onClick={() => pick(!now)}
            >
              <div className={styles.tile} data-lean="" data-press="" data-cue={now ? 'Show before' : 'Show now'}>
                <div className={styles.name}>
                  <h3>{what}</h3>
                  <p>{site}</p>
                </div>
                <p className={styles.times}>{times(before.value, after.value)}</p>
                <span className={styles.circle} aria-hidden="true">
                  <i />
                  <i />
                </span>
                <p className={styles.value}>
                  <strong>
                    <Count value={shown.value} />
                  </strong>
                  <span>
                    {shown.when}
                    <span className={styles.other}>
                      {now
                        ? `, from ${before.value.toLocaleString('en-IN')} ${before.when}`
                        : `, before it reached ${after.value.toLocaleString('en-IN')}`}
                    </span>
                  </span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
