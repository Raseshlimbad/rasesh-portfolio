'use client';

import { pagesIndexed, pagesLeftOut } from '@/data/search';
import { calm, jump } from '@/lib/motion';
import { memo, useEffect, useRef, useState } from 'react';
import styles from './Pages.module.css';

const LAST = pagesIndexed.length - 1;
const MOST = Math.max(...pagesIndexed.map((indexed, day) => indexed + pagesLeftOut[day]));
const STEP = 150;

const after = (day: number) =>
  day === 0 ? 'on the day I started' : `after ${day} ${day === 1 ? 'day' : 'days'}`;

/** A fixed shuffle, so cards turn all over the sheet. It does not say which page is which. */
const turnOf = Array.from({ length: MOST }, (_, page) => (page * 41 + 17) % MOST);

const chart = (() => {
  const line = pagesIndexed.map((indexed, day) => `${day} ${MOST - indexed}`).join('L');
  return { line: `M${line}`, area: `M0 ${MOST}L${line}L${LAST} ${MOST}Z` };
})();

const Page = memo(function Page({ indexed, built }: { indexed: boolean; built: boolean }) {
  return (
    <span className={styles.page} data-in={indexed || undefined} data-built={built || undefined}>
      <span />
    </span>
  );
});

export function Sheet() {
  const [day, setDay] = useState(LAST);
  const sheet = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const indexed = pagesIndexed[day];
  const total = indexed + pagesLeftOut[day];

  // Plays through once, the first time the sheet is on screen.
  useEffect(() => {
    if (calm()) return;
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
    watch.observe(sheet.current!);
    return () => {
      watch.disconnect();
      clearInterval(timer.current);
    };
  }, []);

  return (
    <div className={styles.player}>
      <p className={styles.count}>
        <strong>{indexed}</strong>
        <span>
          of {total} pages in Google {after(day)}
        </span>
      </p>
      <div
        className={styles.sheet}
        ref={sheet}
        data-press=""
        data-cue="Press a page"
        aria-hidden="true"
        onClick={({ currentTarget, clientX, clientY }) => jump(currentTarget.children, clientX, clientY)}
      >
        {turnOf.map((turn, page) => (
          <Page key={page} indexed={turn < indexed} built={turn < total} />
        ))}
      </div>
      <div className={styles.slider} data-cue="Drag">
        <svg viewBox={`0 0 ${LAST} ${MOST}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={chart.area} className={styles.area} />
          <path d={chart.line} className={styles.line} vectorEffect="non-scaling-stroke" />
        </svg>
        <span className={styles.hand} style={{ left: `${(day / LAST) * 100}%` }} aria-hidden="true">
          <i style={{ bottom: `${(indexed / MOST) * 100}%` }} />
        </span>
        <input
          type="range"
          min={0}
          max={LAST}
          value={day}
          aria-label="Days since I started"
          aria-valuetext={`${indexed} of ${total} pages in Google ${after(day)}`}
          onChange={(event) => {
            clearInterval(timer.current);
            setDay(Number(event.target.value));
          }}
        />
      </div>
      <div className={styles.ends} aria-hidden="true">
        <span>The day I started</span>
        <span>Day {LAST}</span>
      </div>
    </div>
  );
}
