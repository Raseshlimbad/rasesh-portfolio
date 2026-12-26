'use client';

import { services } from '@/data/services';
import { celebrate } from '@/lib/motion';
import { useRef, useState, type CSSProperties } from 'react';
import { Arrow } from '../Arrow';
import styles from './Hero.module.css';

/** The jobs a website has to climb past, first job at the bottom. */
const jobs = services.filter(({ done }) => done).toReversed();
const LAST = jobs.length + 1;
const places = Array.from({ length: LAST }, (_, index) => index + 1);
const slot = (place: number) => ({ '--slot': place - 1 }) as CSSProperties;

/** A search page where the visitor's website moves up one place for each job done. */
export function Climb() {
  const [place, setPlace] = useState(LAST);
  const card = useRef<HTMLButtonElement>(null);
  const found = place === 1;
  const finished = jobs[place - 1];

  const move = () => {
    if (found) return setPlace(LAST);
    setPlace(place - 1);
    if (place - 1 > 1) return;
    const { left, width, top } = card.current!.getBoundingClientRect();
    celebrate(left + width / 2, top);
  };

  return (
    <div className={styles.panel}>
      <p className={styles.search} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span>what your customer types</span>
      </p>
      <div className={styles.results} style={{ '--rungs': LAST } as CSSProperties}>
        <div className={styles.places} aria-hidden="true">
          {places.map((number) => (
            <span key={number}>{number}</span>
          ))}
        </div>
        <ul role="list">
          {jobs.map(({ name, short = name, line }, index) => {
            const passed = index + 1 >= place;
            return (
              <li
                key={name}
                className={styles.job}
                style={slot(passed ? index + 2 : index + 1)}
                data-done={passed || undefined}
              >
                <strong>{short}</strong>
                <span>{passed ? 'Done' : line}</span>
              </li>
            );
          })}
        </ul>
        <button ref={card} type="button" className={styles.yours} style={slot(place)} onClick={move}>
          <span key={place} className={styles.hop}>
            <strong>Your website</strong>
            <span className={styles.push}>
              {found ? 'Start again' : 'Move it up'}
              {!found && <Arrow up />}
            </span>
          </span>
        </button>
      </div>
      <p className={styles.status} role="status">
        {found ? (
          <>
            <b>Found.</b> In real life it takes months, and nobody honest can promise first place.
          </>
        ) : finished ? (
          <>
            <b>{finished.short ?? finished.name}:</b> {finished.done}
          </>
        ) : (
          'Press your website to move it up. Each step is a job I do.'
        )}
      </p>
    </div>
  );
}
