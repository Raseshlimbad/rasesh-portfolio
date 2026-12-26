'use client';

import { calm } from '@/lib/motion';
import { useEffect, useRef } from 'react';

const LENGTH = 900;
const write = (value: number) => Math.round(value).toLocaleString('en-IN');

/** A number that runs to its new value. Screen readers get the final value only. */
export function Count({ value }: { value: number }) {
  const text = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);

  useEffect(() => {
    const from = shown.current;
    if (from === value) return;
    if (calm()) {
      shown.current = value;
      text.current!.textContent = write(value);
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function run(now) {
      const part = Math.min(1, Math.max(0, (now - start) / LENGTH));
      shown.current = from + (value - from) * (1 - (1 - part) ** 4);
      text.current!.textContent = write(shown.current);
      if (part < 1) frame = requestAnimationFrame(run);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <>
      <span ref={text} aria-hidden="true">
        {write(shown.current)}
      </span>
      <span className="visually-hidden">{write(value)}</span>
    </>
  );
}
