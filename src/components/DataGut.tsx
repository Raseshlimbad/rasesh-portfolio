import type { Decision } from '@/content/work';
import { useId } from 'react';
import styles from './DataGut.module.css';

/**
 * One decision told two ways. Plain radio buttons and CSS, so it needs no script.
 * Without :has() support both sides stay visible.
 */
export function DataGut({ question, data, gut, placeholder }: Decision) {
  const name = useId();
  const mark = placeholder ? { 'data-placeholder': true } : {};
  return (
    <fieldset className={styles.decision}>
      <legend>{question}</legend>
      <div className={styles.switch}>
        <label>
          <input type="radio" name={name} value="data" defaultChecked />
          <span>Data</span>
        </label>
        <label>
          <input type="radio" name={name} value="gut" />
          <span>Gut</span>
        </label>
      </div>
      <div className={styles.sides}>
        <div className={styles.side} data-side="data">
          <h3>What the numbers said</h3>
          <p {...mark}>{data}</p>
        </div>
        <div className={styles.side} data-side="gut">
          <h3>What I judged</h3>
          <p {...mark}>{gut}</p>
        </div>
      </div>
    </fieldset>
  );
}
