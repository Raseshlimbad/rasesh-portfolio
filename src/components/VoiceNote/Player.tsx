'use client';

import { months } from '@/data/results';
import { companyClicks, companyImpressions, firstDay } from '@/data/search';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { barsPath, DAY, HEIGHT } from './bars';
import { playTune } from './tune';
import styles from './VoiceNote.module.css';

const measures = {
  shown: {
    label: 'Times shown',
    unit: ['time shown', 'times shown'],
    values: companyImpressions,
    path: barsPath(companyImpressions),
  },
  clicks: { label: 'Clicks', unit: ['click', 'clicks'], values: companyClicks, path: barsPath(companyClicks) },
} as const;

type Measure = keyof typeof measures;

const DAYS = companyImpressions.length;
const start = Date.parse(firstDay);
const dates = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const dateOf = (day: number) => dates.format(start + day * 86_400_000);
const monthMarks = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((label, index) => ({
  label,
  day: (Date.UTC(2026, 6 + index, 1) - start) / 86_400_000,
}));

export function Player() {
  const [measure, setMeasure] = useState<Measure>('shown');
  const [day, setDay] = useState(DAYS - 1);
  const [playing, setPlaying] = useState(false);
  const stop = useRef<(() => void) | undefined>(undefined);
  useEffect(() => () => stop.current?.(), []);

  const { values, path, unit } = measures[measure];
  const value = values[day];
  const reading = `${value.toLocaleString('en-IN')} ${unit[value === 1 ? 0 : 1]}`;
  const heard = { '--heard': `${((day + 1) / DAYS) * 100}%` } as CSSProperties;

  const toggle = () => {
    if (playing) return stop.current?.();
    setPlaying(true);
    stop.current = playTune(
      values,
      (part) => setDay(Math.min(DAYS - 1, Math.floor(part * DAYS))),
      () => setPlaying(false),
    );
  };

  return (
    <div className={styles.player}>
      <div className={`wrap ${styles.controls}`}>
        <button type="button" className={styles.play} onClick={toggle}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4.5v15l12.5-7.5z'} fill="currentColor" />
          </svg>
          {playing ? 'Stop' : 'Play six months in 8 seconds'}
        </button>
        <fieldset className="tabs">
          <legend className="visually-hidden">What the bars show</legend>
          {(Object.keys(measures) as Measure[]).map((key) => (
            <label key={key} className={styles.tab}>
              <input
                type="radio"
                name="measure"
                checked={key === measure}
                onChange={() => {
                  stop.current?.();
                  setMeasure(key);
                }}
              />
              {measures[key].label}
            </label>
          ))}
        </fieldset>
      </div>
      <div className={styles.plot} style={heard}>
        <p className={styles.reading} aria-hidden="true">
          <strong>{reading}</strong>
          <span>{dateOf(day)}</span>
        </p>
        <svg viewBox={`0 0 ${DAYS * DAY} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={path} className={styles.ahead} />
        </svg>
        <svg
          viewBox={`0 0 ${DAYS * DAY} ${HEIGHT}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className={styles.heard}
        >
          <path d={path} />
        </svg>
        <input
          type="range"
          min={0}
          max={DAYS - 1}
          value={day}
          aria-label="Day"
          aria-valuetext={`${dateOf(day)}: ${reading}`}
          onPointerMove={(event) => {
            if (event.pointerType !== 'mouse' || playing) return;
            const box = event.currentTarget.getBoundingClientRect();
            setDay(Math.max(0, Math.min(DAYS - 1, Math.floor(((event.clientX - box.left) / box.width) * DAYS))));
          }}
          onChange={(event) => {
            stop.current?.();
            setDay(Number(event.target.value));
          }}
        />
        <div className={styles.months} aria-hidden="true">
          {monthMarks.map(({ label, day: at }) => (
            <span key={label} style={{ left: `${(at / DAYS) * 100}%` }}>
              {label}
            </span>
          ))}
        </div>
      </div>
      <details className="wrap numbers">
        <summary>See it as a table</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">2026</th>
              <th scope="col">Times shown</th>
              <th scope="col">Clicks</th>
            </tr>
          </thead>
          <tbody>
            {months.map(({ name, shown, clicks }) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{shown.toLocaleString('en-IN')}</td>
                <td>{clicks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
