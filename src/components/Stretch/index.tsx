'use client';

import { useEffect, useRef } from 'react';
import { stretch } from './stretch';
import styles from './Stretch.module.css';

/** Large words whose letters widen near the pointer, using the width axis of the typeface. */
export function Stretch({ lines, wave }: { lines: readonly string[]; wave?: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => stretch(root.current!, wave), [wave]);
  return (
    <span ref={root}>
      {lines.map((line, index) => (
        <span key={line} className={styles.line}>
          {index < lines.length - 1 ? `${line} ` : line}
        </span>
      ))}
    </span>
  );
}
