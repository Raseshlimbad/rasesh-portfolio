'use client';

import { moveGroups } from '@/data/moves';
import { useState, type CSSProperties, type PointerEvent } from 'react';
import { Arrow } from '../Arrow';
import { compare, type Part } from './compare';
import styles from './Moves.module.css';

const all = moveGroups.flatMap(({ name, moves }) => moves.map((move) => ({ ...move, group: name })));
const firsts = moveGroups.map((_, group) => moveGroups.slice(0, group).reduce((sum, { moves }) => sum + moves.length, 0));
/** Opens on a move that shows both a part leaving and a part arriving. */
const OPENING = all.findIndex(({ from }) => from === '/hire-talent/full-stack-developer');

/** Lets a long address break after a slash or a hyphen, and nowhere else. */
const breakable = (text: string) => text.split(/(?<=[/-])/).flatMap((piece, index) => [<wbr key={index} />, piece]);

function Address({ parts, old }: { parts: Part[]; old?: boolean }) {
  return parts.map(({ text, same }, index) => {
    if (same) return <span key={index}>{breakable(text)}</span>;
    return old ? <s key={index}>{breakable(text)}</s> : <mark key={index}>{breakable(text)}</mark>;
  });
}

/** One square for each old address. Point at one to read where it went. */
export function Explorer() {
  const [at, setAt] = useState(OPENING);
  const move = all[at];
  const { from, to } = compare(move.from, move.to);
  const step = (by: number) => setAt((at + by + all.length) % all.length);

  const point = ({ target }: PointerEvent) => {
    const index = target instanceof HTMLElement ? target.dataset.index : undefined;
    if (index) setAt(Number(index));
  };

  return (
    <div className={styles.explorer}>
      <div className={styles.reader}>
        <div className={styles.addresses} role="status">
          <p className={styles.old} key={`old-${at}`}>
            <span>Old address</span>
            <b>
              <Address parts={from} old />
            </b>
          </p>
          <p className={styles.sign}>
            <Arrow />
            <span>forwards for good (301)</span>
          </p>
          <p className={styles.new} key={`new-${at}`}>
            <span>New address</span>
            <b>
              <Address parts={to} />
            </b>
          </p>
        </div>
        <div className={styles.steps}>
          <button type="button" onClick={() => step(-1)} aria-label="Previous address" className={styles.back}>
            <Arrow />
          </button>
          <span>
            {at + 1} of {all.length}
          </span>
          <button type="button" onClick={() => step(1)} aria-label="Next address">
            <Arrow />
          </button>
        </div>
      </div>
      <div className={styles.groups} onPointerOver={point} onPointerDown={point} data-press="" data-cue="Pick a square" aria-hidden="true">
        {moveGroups.map(({ name, moves }, group) => (
          <div key={name} className={styles.group} data-group={group} data-on={move.group === name || undefined}>
            <p>
              <b>{moves.length}</b> {name}
            </p>
            <div className={styles.squares}>
              {moves.map(({ from: address }, index) => {
                const place = firsts[group] + index;
                return (
                  <i
                    key={address}
                    data-index={place}
                    data-on={place === at || undefined}
                    style={{ '--n': place } as CSSProperties}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
