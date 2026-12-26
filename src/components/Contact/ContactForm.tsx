'use client';

import { site } from '@/config/site';
import { services } from '@/data/services';
import { celebrate } from '@/lib/motion';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Arrow } from '../Arrow';
import styles from './Contact.module.css';

const topics = [...services.map(({ name, short = name }) => short), 'Not sure yet'];

type State = 'ready' | 'sending' | 'sent' | 'failed';

/** The same message, ready for the visitor's own email app. */
function asEmail(form: FormData) {
  const line = (label: string, name: string) => {
    const value = form.getAll(name).join(', ');
    return value ? `${label}: ${value}\n` : '';
  };
  const text = `${form.get('message')}\n\n${line('Name', 'name')}${line('Website', 'website')}${line('About', 'topics')}`;
  return `mailto:${site.email}?subject=${encodeURIComponent('About my website')}&body=${encodeURIComponent(text)}`;
}

/** Posts to the mail handler. Without scripts the browser posts the form by itself. */
export function ContactForm() {
  const [state, setState] = useState<State>('ready');
  const [problem, setProblem] = useState('');
  const [backup, setBackup] = useState(`mailto:${site.email}`);
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLDivElement>(null);

  // "Ask about" links elsewhere on the page tick their own topic on the way here.
  useEffect(() => {
    const pick = ({ target }: MouseEvent) => {
      const topic = target instanceof Element && target.closest<HTMLElement>('[data-topic]')?.dataset.topic;
      const box = topic && form.current?.querySelector<HTMLInputElement>(`[value="${topic}"]`);
      if (box) box.checked = true;
    };
    document.addEventListener('click', pick);
    return () => document.removeEventListener('click', pick);
  }, []);

  useEffect(() => {
    if (state !== 'sent') return;
    // The form was taller than its answer, so the page has just moved.
    thanks.current!.focus({ preventScroll: true });
    thanks.current!.scrollIntoView({ block: 'center', behavior: 'instant' });
    const { left, top, width } = thanks.current!.getBoundingClientRect();
    celebrate(left + width / 2, top + 40);
  }, [state]);

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;
    const data = new FormData(event.currentTarget);
    setState('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(data), topics: data.getAll('topics') }),
      });
      if (response.ok) return setState('sent');
      const answer = (await response.json().catch(() => null)) as { problem?: string } | null;
      setProblem(answer?.problem ?? 'The message did not go through.');
    } catch {
      setProblem('The message did not go through. Are you online?');
    }
    setBackup(asEmail(data));
    setState('failed');
  };

  if (state === 'sent') {
    return (
      <div ref={thanks} className={styles.thanks} tabIndex={-1} role="status">
        <h3>You are first in my inbox</h3>
        <p>Your message has arrived. I read every one myself, and I will write back to the address you gave.</p>
        <button type="button" className="button" onClick={() => setState('ready')}>
          Write another one
        </button>
      </div>
    );
  }

  return (
    <form ref={form} className={styles.form} action="/api/contact" method="post" onSubmit={send}>
      <p className={styles.field}>
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" maxLength={80} required />
      </p>
      <p className={styles.field}>
        <label htmlFor="email">Your email</label>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required />
      </p>
      <p className={styles.field}>
        <label htmlFor="website">
          Your website <span>if you have one</span>
        </label>
        <input id="website" name="website" autoComplete="url" inputMode="url" maxLength={200} />
      </p>
      <fieldset className={styles.topics}>
        <legend>
          What is it about? <span>pick any</span>
        </legend>
        {topics.map((topic) => (
          <label key={topic}>
            <input type="checkbox" name="topics" value={topic} />
            {topic}
          </label>
        ))}
      </fieldset>
      <p className={styles.field}>
        <label htmlFor="message">What do you sell, and who should find it?</label>
        <textarea id="message" name="message" rows={4} minLength={10} maxLength={4000} required />
      </p>
      {/* People never see this one. Programs that fill in every box do. */}
      <p className={styles.trap} aria-hidden="true">
        <label htmlFor="fax">Leave this empty</label>
        <input id="fax" name="fax" tabIndex={-1} autoComplete="off" />
      </p>
      <div className={styles.send}>
        <button type="submit" className="button" aria-disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending' : 'Send it to Rasesh'}
          <Arrow />
        </button>
        <p className="small">It goes straight to my inbox. This website keeps no copy.</p>
      </div>
      <p className={styles.problem} role="alert">
        {state === 'failed' && (
          <>
            {problem} Nothing is lost: <a href={backup}>send the same message from your email app</a>.
          </>
        )}
      </p>
    </form>
  );
}
