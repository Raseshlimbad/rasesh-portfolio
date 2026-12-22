import { useId, type ReactNode } from 'react';
import styles from './Aside.module.css';

/**
 * A word that opens a short note. Uses the browser's own popover, so it works
 * by click, tap and keyboard without any script.
 */
export function Aside({ word, children }: { word: string; children: ReactNode }) {
  const id = `note-${useId().replace(/[^\w-]/g, '')}`;
  const anchor = `--${id}`;
  return (
    <>
      <button type="button" className={styles.word} popoverTarget={id} style={{ anchorName: anchor }}>
        {word}
      </button>
      <span id={id} popover="auto" className={styles.note} style={{ positionAnchor: anchor }}>
        {children}
      </span>
    </>
  );
}
