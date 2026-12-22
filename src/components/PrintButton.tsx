'use client';

import styles from './PrintButton.module.css';

export function PrintButton() {
  return (
    <button type="button" className={`button ${styles.print}`} onClick={() => window.print()}>
      Print or save as PDF
    </button>
  );
}
