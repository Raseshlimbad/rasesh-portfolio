'use client';

import { celebrate } from '@/lib/motion';
import { useState, type MouseEvent } from 'react';

const messages = { ready: 'Copy my email', done: 'Copied', failed: 'Select it above to copy' };

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<keyof typeof messages>('ready');

  const copy = async ({ currentTarget }: MouseEvent<HTMLButtonElement>) => {
    const { left, top, width } = currentTarget.getBoundingClientRect();
    try {
      await navigator.clipboard.writeText(email);
      setState('done');
      celebrate(left + width / 2, top);
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('ready'), 2600);
  };

  return (
    <button type="button" className="button" onClick={copy}>
      <span aria-live="polite">{messages[state]}</span>
    </button>
  );
}
