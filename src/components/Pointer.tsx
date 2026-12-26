'use client';

import { calm, plusOne } from '@/lib/motion';
import { currentVisit, LAST_PLACE, updateVisit } from '@/lib/visit';
import { useEffect } from 'react';

const TILT = 7;

/** One set of listeners for the whole page: clicks, scroll position and cards that lean towards the pointer. */
export function Pointer() {
  useEffect(() => {
    const events = new AbortController();
    const { signal } = events;

    addEventListener(
      'click',
      (event) => {
        updateVisit({ clicks: currentVisit().clicks + 1 });
        // A click made with the keyboard has no place on the screen.
        if (event.detail > 0) plusOne(event.clientX, event.clientY);
      },
      { signal },
    );

    const climb = () => {
      const room = document.documentElement.scrollHeight - innerHeight;
      const part = room > 0 ? Math.min(1, scrollY / (room - innerHeight * 0.4)) : 0;
      const position = LAST_PLACE - Math.floor(part * (LAST_PLACE - 1));
      if (position !== currentVisit().position) updateVisit({ position });
    };
    climb();
    addEventListener('scroll', climb, { passive: true, signal });

    if (matchMedia('(hover: hover)').matches && !calm()) {
      let card: HTMLElement | null = null;
      addEventListener(
        'pointermove',
        ({ target, clientX, clientY }) => {
          const next = target instanceof Element ? target.closest<HTMLElement>('[data-lean]') : null;
          if (card && card !== next) card.style.transform = '';
          card = next;
          if (!card) return;
          const { left, top, width, height } = card.getBoundingClientRect();
          const x = (clientX - left) / width - 0.5;
          const y = (clientY - top) / height - 0.5;
          card.style.transform = `perspective(60rem) rotateX(${(-y * TILT).toFixed(2)}deg) rotateY(${(x * TILT).toFixed(2)}deg)`;
        },
        { passive: true, signal },
      );
    }
    return () => events.abort();
  }, []);
  return null;
}
