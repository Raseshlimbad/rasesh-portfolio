'use client';

import { faults, type FaultId } from '@/data/faults';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import styles from './NoticingLens.module.css';
import { PlantPhoto } from './PlantPhoto';
import { SamplePage } from './SamplePage';
import { useLensMotion } from './use-lens-motion';

/** How long the lens must rest on a fault before it counts as noticed. */
const DWELL_MS = 160;

const faultById = new Map(faults.map((fault) => [fault.id, fault]));
const everyFault = faults.map((fault) => fault.id);

const visible: Record<FaultId, ReactNode> = {
  title: <span className={styles.tab}>Home</span>,
  robots: <span className={styles.brand}>Fern Street</span>,
  heading: <span className={styles.big}>Welcome to our website</span>,
  image: <PlantPhoto />,
  link: (
    <span>
      We sell indoor plants and deliver across Leeds. To see them, <u>click here</u>.
    </span>
  ),
};

function progress(found: number): string {
  if (found === 0) return 'Five things are wrong with this page.';
  if (found === faults.length) return 'That’s all five. I’d fix every one of them.';
  return `You’ve noticed ${found} of ${faults.length}.`;
}

export function NoticingLens() {
  const [found, setFound] = useState<readonly FaultId[]>([]);
  const [current, setCurrent] = useState<FaultId | null>(null);
  const [open, setOpen] = useState(false);

  const { stage, lens, source, glideTo, codeCentre } = useLensMotion();
  const notes = useRef<HTMLOListElement>(null);
  const hovered = useRef<FaultId | null>(null);
  const dwell = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(dwell.current), []);

  function notice(id: FaultId) {
    setCurrent(id);
    setFound((before) => (before.includes(id) ? before : [...before, id]));
  }

  function inspect(id: FaultId) {
    const centre = codeCentre(id);
    if (centre) glideTo(centre);
    notice(id);
  }

  function restOn(id: FaultId | null) {
    if (id === hovered.current) return;
    hovered.current = id;
    clearTimeout(dwell.current);
    if (id) dwell.current = setTimeout(() => notice(id), DWELL_MS);
  }

  function follow(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    glideTo({ x: event.clientX - box.left, y: event.clientY - box.top });
    // A captured touch keeps its first target, so ask what is really below it.
    const below = document.elementFromPoint(event.clientX, event.clientY);
    const fault = below?.closest<HTMLElement>('[data-fault]')?.dataset.fault;
    restOn((fault as FaultId | undefined) ?? null);
  }

  function showAll() {
    setFound(everyFault);
    setOpen(true);
    notes.current?.focus({ preventScroll: true });
  }

  return (
    <div className={styles.root} data-open={open || undefined}>
      <div
        ref={stage}
        className={styles.stage}
        data-stage
        onPointerMove={follow}
        onPointerLeave={() => restOn(null)}
      >
        <SamplePage
          render={(id) => {
            const { target, visibleText } = faultById.get(id)!;
            return (
              <button
                type="button"
                data-fault={id}
                data-found={found.includes(id) || undefined}
                // Starts with the visible words, so voice control can find the button.
                aria-label={[visibleText, `Inspect the ${target}`].filter(Boolean).join('. ')}
                aria-describedby={`fault-${id}`}
                onClick={() => inspect(id)}
                onFocus={(event) => {
                  if (event.currentTarget.matches(':focus-visible')) inspect(id);
                }}
              >
                {visible[id]}
              </button>
            );
          }}
        />
        <div ref={lens} className={styles.lens} data-lens aria-hidden="true">
          <div ref={source} className={styles.source}>
            <SamplePage render={(id) => <code data-code={id}>{faultById.get(id)!.code}</code>} />
          </div>
        </div>
      </div>

      <div className={styles.findings}>
        <p className={styles.count} role="status">
          {progress(found.length)}
        </p>
        <p className={styles.hint}>
          Move the lens over it to read the code underneath. You can also tap a part of the page, or
          use the Tab key.
        </p>
        <button type="button" className={styles.all} onClick={showAll} hidden={open}>
          Show all five
        </button>
        <ol role="list" className={styles.notes} ref={notes} tabIndex={-1}>
          {faults.map(({ id, name, problem, fix }) => (
            <li key={id} id={`fault-${id}`} data-note={id} data-current={id === current || undefined}>
              <h3>{name}</h3>
              <p>{problem}</p>
              <p>
                <strong>The fix.</strong> {fix}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
