import type { CSSProperties } from 'react';
import styles from './Awning.module.css';

/** A shop awning that hangs over the top of the next section. */
export function Awning({ one, two }: { one: string; two: string }) {
  return (
    <div
      className={styles.awning}
      style={{ '--one': `var(--${one})`, '--two': `var(--${two})` } as CSSProperties}
      aria-hidden="true"
    />
  );
}
