'use client';

import { calm, plusOne } from '@/lib/motion';
import { currentVisit, LAST_PLACE, updateVisit } from '@/lib/visit';
import { useEffect } from 'react';

const TILT = 7;
/** How far from the tip of the cursor its few words hang. */
const HANG = 20;

const near = (target: EventTarget | null, selector: string) =>
  target instanceof Element ? target.closest<HTMLElement>(selector) : null;

/** What follows the mouse: a few words over things to play with, and a torch in the dark theme. */
function follow(signal: AbortSignal) {
  const cue = document.createElement('div');
  const torch = document.createElement('div');
  cue.className = 'cue';
  torch.className = 'torch';
  cue.ariaHidden = torch.ariaHidden = 'true';
  document.body.append(torch, cue);
  signal.addEventListener('abort', () => [cue, torch].forEach((part) => part.remove()));

  let x = 0;
  let y = 0;
  let shownX = 0;
  let shownY = 0;
  let width = 0;
  let frame = 0;

  const run = () => {
    shownX += (x - shownX) * 0.24;
    shownY += (y - shownY) * 0.24;
    const settled = Math.abs(x - shownX) + Math.abs(y - shownY) < 0.3;
    const side = shownX + HANG + width > innerWidth ? -HANG - width : HANG;
    cue.style.transform = `translate(${(shownX + side).toFixed(1)}px, ${(shownY + HANG).toFixed(1)}px)`;
    torch.style.transform = `translate(${shownX.toFixed(1)}px, ${shownY.toFixed(1)}px)`;
    frame = settled ? 0 : requestAnimationFrame(run);
  };

  addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      if (!torch.dataset.on) {
        shownX = event.clientX;
        shownY = event.clientY;
        torch.dataset.on = '';
      }
      x = event.clientX;
      y = event.clientY;
      const words = near(event.target, '[data-cue]')?.dataset.cue ?? '';
      if (words && words !== cue.textContent) {
        cue.textContent = words;
        width = cue.offsetWidth;
      }
      cue.toggleAttribute('data-on', words !== '');
      frame ||= requestAnimationFrame(run);
    },
    { passive: true, signal },
  );
  document.documentElement.addEventListener(
    'pointerleave',
    () => {
      cue.removeAttribute('data-on');
      delete torch.dataset.on;
    },
    { signal },
  );
}

/** Cards that lean towards the mouse. */
function lean(signal: AbortSignal) {
  let card: HTMLElement | null = null;
  addEventListener(
    'pointermove',
    ({ target, clientX, clientY }) => {
      const next = near(target, '[data-lean]');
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

/** One set of listeners for the whole page. The cursor itself is an image set in CSS, so it never lags. */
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

    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !calm()) {
      follow(signal);
      lean(signal);
    }
    return () => events.abort();
  }, []);
  return null;
}
