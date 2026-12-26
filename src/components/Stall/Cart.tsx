'use client';

import { months, PER_BERRY } from '@/data/results';
import { useEffect, useRef, useState } from 'react';
import { CartBack, CartFront, Heap } from './CartDrawing';
import styles from './Stall.module.css';
import { usePile } from './use-pile';

const LAST = months.length - 1;
/** Time each month stays on the dial while the cart fills by itself. */
const MONTH = 900;

export function Cart() {
  const [month, setMonth] = useState<number>(LAST);
  const [filling, setFilling] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const cart = useRef<HTMLDivElement>(null);
  const street = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  // The page arrives showing December. With motion allowed, it replays from July.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setMonth(0);
    setFilling(true);
  }, []);

  useEffect(() => {
    if (!filling || month === LAST) return;
    const next = setTimeout(() => setMonth(month + 1), MONTH);
    return () => clearTimeout(next);
  }, [filling, month]);

  const { name, shown } = months[month];
  usePile({ scene, cart, street, canvas }, Math.round(shown / PER_BERRY));

  return (
    <div className={styles.scene} ref={scene}>
      <div className={styles.street} ref={street} />
      <div className={styles.cart} ref={cart}>
        <CartBack level={month + 1} />
        <p className={styles.tag}>
          <strong>{shown.toLocaleString('en-IN')}</strong>
          <span>times my company’s site was shown on Google</span>
          <span>{name}</span>
        </p>
      </div>
      <canvas className={styles.berries} ref={canvas} aria-hidden="true" />
      <div className={`${styles.cart} ${styles.front}`}>
        <noscript className={styles.still}>
          <Heap />
        </noscript>
        <CartFront />
      </div>
      <div className={styles.dial}>
        <div className={`wrap ${styles.dialRow}`}>
          <p className={`small ${styles.key}`}>
            One berry is 100 times shown on Google. Pick a month, or poke the pile.
          </p>
          <fieldset className={styles.months}>
            <legend className="visually-hidden">Month to show in the cart</legend>
            {months.map(({ short, shown: value }, index) => (
              <label key={short}>
                <input
                  type="radio"
                  name="month"
                  checked={index === month}
                  onChange={() => {
                    setFilling(false);
                    setMonth(index);
                  }}
                />
                <b>{short}</b>
                <span>{value.toLocaleString('en-IN')}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </div>
    </div>
  );
}
