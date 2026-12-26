'use client';

import { monthName, months } from '@/data/results';
import { calm, jump } from '@/lib/motion';
import { memo, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Count } from '../Count';
import { Shop, Skyline } from './Scenery';
import styles from './Street.module.css';

/** How many views one figure stands for. */
const EACH = 50;
const STEP = 800;
const LAST = months.length - 1;
const passing = months.map(({ shown }) => Math.round(shown / EACH));
const entering = months.map(({ clicks }) => Math.round(clicks / EACH));
const MOST = Math.max(...passing);
const figures = Array.from({ length: MOST }, (_, index) => index);

/** Its place on the pavement follows from its number, in CSS. */
const Figure = memo(function Figure({ number, here, inside }: { number: number; here: boolean; inside: boolean }) {
  return (
    <i style={{ '--n': number } as CSSProperties} data-away={!here || undefined} data-inside={inside || undefined} />
  );
});

export function Crowd() {
  const [month, setMonth] = useState(LAST);
  const street = useRef<HTMLDivElement>(null);
  const crowd = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  // Walks through the six months once, the first time the street is on screen.
  useEffect(() => {
    if (calm()) return;
    setMonth(0);
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        timer.current = setInterval(() => {
          setMonth((now) => {
            if (now >= LAST - 1) clearInterval(timer.current);
            return Math.min(LAST, now + 1);
          });
        }, STEP);
      },
      { threshold: 0.5 },
    );
    watch.observe(street.current!);
    return () => {
      watch.disconnect();
      clearInterval(timer.current);
    };
  }, []);

  const { shown, clicks } = months[month];

  return (
    <>
      <div className={`wrap ${styles.reading}`}>
        <p>
          <strong>
            <Count value={shown} />
          </strong>
          <span>walked past</span>
        </p>
        <p className={styles.came}>
          <strong>
            <Count value={clicks} />
          </strong>
          <span>came in</span>
        </p>
      </div>
      <div
        ref={street}
        className={styles.street}
        style={{ '--month': month / LAST } as CSSProperties}
        data-press=""
        data-cue="Say hello"
        aria-hidden="true"
        onClick={({ clientX, clientY }) => jump(crowd.current!.children, clientX, clientY, 320)}
      >
        <Skyline className={styles.skyline} />
        <Shop className={styles.shop} />
        <div className={styles.crowd} ref={crowd}>
          {figures.map((number) => (
            <Figure key={number} number={number} here={number < passing[month]} inside={number < entering[month]} />
          ))}
        </div>
      </div>
      <fieldset className={`wrap ${styles.months}`}>
        <legend className="visually-hidden">Month</legend>
        {months.map(({ shown: views }, index) => (
          <label key={index} style={{ '--share': views / months[LAST].shown } as CSSProperties}>
            <input
              type="radio"
              name="month"
              checked={index === month}
              aria-label={`${monthName(index)}: shown ${views.toLocaleString('en-IN')} times`}
              onChange={() => {
                clearInterval(timer.current);
                setMonth(index);
              }}
            />
            <b>{views.toLocaleString('en-IN')}</b>
            <i />
            <span>
              <span className={styles.word}>Month </span>
              {index + 1}
            </span>
          </label>
        ))}
      </fieldset>
    </>
  );
}
