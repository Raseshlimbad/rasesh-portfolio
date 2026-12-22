import type { ReactNode } from 'react';
import styles from './PageIntro.module.css';

export function PageIntro({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <header className={`wrap ${styles.intro}`}>
      <h1>{heading}</h1>
      <div className="lede">{children}</div>
    </header>
  );
}
