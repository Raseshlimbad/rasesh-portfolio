'use client';

import { calm } from '@/lib/motion';
import { chosenTheme, setTheme, systemTheme, type Theme } from '@/lib/theme';
import { useEffect, type MouseEvent } from 'react';

const now = () => document.documentElement.dataset.theme as Theme;

/** Turns the lights off and on. The new theme opens as a circle from the button. */
export function ThemeSwitch({ className }: { className: string }) {
  // Follows the system for as long as the visitor has not chosen.
  useEffect(() => {
    setTheme(now());
    const system = matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      if (!chosenTheme()) setTheme(systemTheme());
    };
    system.addEventListener('change', follow);
    return () => system.removeEventListener('change', follow);
  }, []);

  const flip = ({ currentTarget }: MouseEvent<HTMLButtonElement>) => {
    const next = now() === 'dark' ? 'light' : 'dark';
    const change = () => setTheme(next, true);
    if (calm() || !document.startViewTransition) return change();
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const { style } = document.documentElement;
    style.setProperty('--from-x', `${left + width / 2}px`);
    style.setProperty('--from-y', `${top + height / 2}px`);
    document.startViewTransition(change);
  };

  return (
    <button type="button" className={className} onClick={flip}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <mask id="moon">
          <rect width="24" height="24" fill="#fff" />
          <circle cx="17.5" cy="7.5" r="8" fill="#000" />
        </mask>
        <circle className="sun" cx="12" cy="12" r="5.5" />
        <path className="sun" d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" />
        <circle className="moon" cx="12" cy="12" r="10" mask="url(#moon)" />
      </svg>
      <span className="visually-hidden" data-when="light">
        Switch to the dark theme
      </span>
      <span className="visually-hidden" data-when="dark">
        Switch to the light theme
      </span>
    </button>
  );
}
