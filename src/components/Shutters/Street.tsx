'use client';

import { firstIndexDay, pagesIndexed, pagesLeftOut } from '@/data/search';
import { memo, useEffect, useRef, useState } from 'react';
import styles from './Shutters.module.css';

const LAST = pagesIndexed.length - 1;
const SHOPS = Math.max(...pagesIndexed.map((open, day) => open + pagesLeftOut[day]));
const start = Date.parse(firstIndexDay);
const dates = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const STEP = 75;

/** A fixed shuffle, so shutters open all over the street. It does not say which page is which. */
const turnOf = Array.from({ length: SHOPS }, (_, shop) => (shop * 41 + 17) % SHOPS);

const chart = (() => {
  const line = pagesIndexed.map((open, day) => `${day} ${SHOPS - open}`).join('L');
  return { line: `M${line}`, area: `M0 ${SHOPS}L${line}L${LAST} ${SHOPS}Z` };
})();

const Shop = memo(function Shop({ open, built, look }: { open: boolean; built: boolean; look: number }) {
  return (
    <span className={styles.shop} data-open={open || undefined} data-built={built || undefined} data-look={look}>
      <span className={styles.shutter} />
    </span>
  );
});

export function Street() {
  const [day, setDay] = useState(LAST);
  const street = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const open = pagesIndexed[day];
  const total = open + pagesLeftOut[day];
  const date = dates.format(start + day * 86_400_000);

  // Plays through once, the first time the street is on screen.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setDay(0);
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        timer.current = setInterval(() => {
          setDay((now) => {
            if (now >= LAST) clearInterval(timer.current);
            return Math.min(LAST, now + 1);
          });
        }, STEP);
      },
      { threshold: 0.35 },
    );
    watch.observe(street.current!);
    return () => {
      watch.disconnect();
      clearInterval(timer.current);
    };
  }, []);

  return (
    <div className={styles.player}>
      <p className={styles.count}>
        <strong>{open}</strong>
        <span>
          of {total} pages open on {date}
        </span>
      </p>
      <div className={styles.street} ref={street} aria-hidden="true">
        {turnOf.map((turn, shop) => (
          <Shop key={shop} open={turn < open} built={turn < total} look={shop % 5} />
        ))}
      </div>
      <div className={styles.slider}>
        <svg viewBox={`0 0 ${LAST} ${SHOPS}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={chart.area} className={styles.area} />
          <path d={chart.line} className={styles.line} vectorEffect="non-scaling-stroke" />
        </svg>
        <span className={styles.hand} style={{ left: `${(day / LAST) * 100}%` }} aria-hidden="true">
          <i style={{ bottom: `${(open / SHOPS) * 100}%` }} />
        </span>
        <input
          type="range"
          min={0}
          max={LAST}
          value={day}
          aria-label="Date"
          aria-valuetext={`${date}: ${open} of ${total} pages in Google's index`}
          onChange={(event) => {
            clearInterval(timer.current);
            setDay(Number(event.target.value));
          }}
        />
      </div>
      <div className={styles.ends} aria-hidden="true">
        <span>4 Oct</span>
        <span>Drag to open and close the street</span>
        <span>21 Dec</span>
      </div>
    </div>
  );
}
