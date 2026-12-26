import type { Sign } from '@/data/services';
import type { ReactNode } from 'react';
import styles from './Services.module.css';

const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const edge = { stroke: 'currentColor', strokeWidth: 6, strokeLinejoin: 'round' } as const;

/** Each drawing acts out its service as the sign scrolls past. */
const drawings: Record<Sign, ReactNode> = {
  crawl: (
    <>
      <path d="M34 50H186" {...line} strokeDasharray="1 13" />
      {[34, 110, 186].map((x) => (
        <rect
          key={x}
          x={x - 22}
          y="22"
          width="44"
          height="56"
          rx="6"
          fill="var(--paper)"
          stroke="currentColor"
          strokeWidth="6"
        />
      ))}
      <g className={styles.crawler}>
        <path d="M20 36l-14-9M18 50H2M20 64l-14 9M48 36l14-9M50 50h16M48 64l14 9" {...line} strokeWidth="5" />
        <circle cx="34" cy="50" r="17" fill="currentColor" />
        <circle cx="28" cy="45" r="4" fill="var(--paper)" />
        <circle cx="40" cy="45" r="4" fill="var(--paper)" />
      </g>
    </>
  ),
  title: (
    <>
      <rect x="8" y="10" width="204" height="80" rx="10" fill="var(--paper)" stroke="currentColor" strokeWidth="6" />
      <path d="M28 32h52" {...line} strokeWidth="5" />
      <path className={styles.typed} d="M28 50h150" {...line} strokeWidth="13" />
      <path d="M28 70h164" {...line} strokeWidth="5" />
    </>
  ),
  links: (
    <>
      <rect className={styles.linkLeft} x="36" y="28" width="88" height="44" rx="22" {...line} strokeWidth="14" />
      <rect className={styles.linkRight} x="96" y="28" width="88" height="44" rx="22" {...line} strokeWidth="14" />
    </>
  ),
  pen: (
    <>
      <path
        className={styles.written}
        pathLength="1"
        d="M10 74c18-44 34-44 32-16s18 30 32-4 26-28 24-2 20 28 34 0 22-14 24 4"
        {...line}
        strokeWidth="7"
      />
      <g className={styles.pen}>
        <path d="M156 58l6-22 34-34 16 16-34 34z" fill="currentColor" />
      </g>
    </>
  ),
  horn: (
    <>
      <path d="M22 38h24l52-28v80L46 62H22z" fill="currentColor" />
      {[0, 1, 2].map((n) => (
        <path
          key={n}
          className={styles.sound}
          d={`M${120 + n * 28} ${34 - n * 9}q${16 + n * 4} ${16 + n * 9} 0 ${32 + n * 18}`}
          {...line}
          strokeWidth="8"
        />
      ))}
    </>
  ),
  mail: (
    <>
      <rect x="38" y="16" width="144" height="76" rx="9" fill="var(--paper)" stroke="currentColor" strokeWidth="6" />
      <path className={styles.letter} d="M62 74V40h96v34" fill="var(--sign)" {...edge} />
      <path d="M41 88l50-34h38l50 34" fill="var(--paper)" {...edge} />
      <path className={styles.flap} d="M41 20l69 42 69-42z" fill="currentColor" {...edge} />
    </>
  ),
  answer: (
    <>
      <path
        d="M20 10h180a10 10 0 0 1 10 10v44a10 10 0 0 1-10 10H64L42 94V74H20a10 10 0 0 1-10-10V20a10 10 0 0 1 10-10z"
        fill="var(--paper)"
        {...edge}
      />
      <path d="M30 28h110M30 58h84" {...line} strokeWidth="5" />
      <path className={styles.quoted} d="M30 43h146" {...line} strokeWidth="13" />
    </>
  ),
  spanner: (
    <>
      <path
        d="M60 22l23 14v28L60 78 37 64V36z"
        fill="var(--paper)"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        className={styles.spanner}
        d="M37 8a48 48 0 0 1 66 27h91a15 15 0 0 1 0 30h-91a48 48 0 0 1-66 27l0-20 23 13 23-13V28L60 15 37 28z"
        fill="currentColor"
      />
    </>
  ),
};

export function SignDrawing({ sign }: { sign: Sign }) {
  return (
    <svg className={styles.drawing} viewBox="0 0 220 100" aria-hidden="true">
      {drawings[sign]}
    </svg>
  );
}
