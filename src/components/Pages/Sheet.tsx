'use client';

import { firstIndexDay, pagesIndexed, pagesLeftOut } from '@/data/search';
import { calm } from '@/lib/motion';
import { memo, useEffect, useRef, useState, type MouseEvent } from 'react';
import styles from './Pages.module.css';

const LAST = pagesIndexed.length - 1;
const MOST = Math.max(...pagesIndexed.map((indexed, day) => indexed + pagesLeftOut[day]));
const start = Date.parse(firstIndexDay);
const dates = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const STEP = 75;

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

/** A jump that travels outwards from the card that was pressed. */
function ripple({ currentTarget, clientX, clientY }: MouseEvent<HTMLDivElement>) {
  if (calm()) return;
  const places = [...currentTarget.children].map((page) => page.getBoundingClientRect());
  [...currentTarget.children].forEach((page, index) => {
    const { left, top, width, height } = places[index];
    const away = Math.hypot(left + width / 2 - clientX, top + height / 2 - clientY);
    const jump = Math.max(0, 1 - away / 700);
    page.animate(
      [
        {},
        { transform: `translateY(${-26 * jump}px) scale(${1 + 0.35 * jump})`, offset: 0.35, easing: 'ease-in-out' },
        {},
      ],
      { duration: 520, delay: away * 0.9, easing: 'ease-out' },
    );
  });
}

export function Sheet() {
  const [day, setDay] = useState(LAST);
  const sheet = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const indexed = pagesIndexed[day];
  const total = indexed + pagesLeftOut[day];
  const date = dates.format(start + day * 86_400_000);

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
          of {total} pages in Google on {date}
        </span>
      </p>
      <div className={styles.sheet} ref={sheet} aria-hidden="true" onClick={ripple}>
        {turnOf.map((turn, page) => (
          <Page key={page} indexed={turn < indexed} built={turn < total} />
        ))}
      </div>
      <div className={styles.slider}>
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
          aria-label="Date"
          aria-valuetext={`${date}: ${indexed} of ${total} pages in Google's index`}
          onChange={(event) => {
            clearInterval(timer.current);
            setDay(Number(event.target.value));
          }}
        />
      </div>
      <div className={styles.ends} aria-hidden="true">
        <span>4 October</span>
        <span>21 December</span>
      </div>
    </div>
  );
}
