import type { ReactNode } from 'react';
import styles from './PencilRing.module.css';

/** Circles a few words in pencil, as if someone had just spotted them. */
export function PencilRing({ children }: { children: ReactNode }) {
  return (
    <span className={styles.ring}>
      {children}
      <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          vectorEffect="non-scaling-stroke"
          d="M168 12C120 -2 34 2 12 26c-20 24 30 48 92 48 58 0 96-18 90-42C188 10 128 3 74 9"
        />
      </svg>
    </span>
  );
}
