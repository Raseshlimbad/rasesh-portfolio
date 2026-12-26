import { useSyncExternalStore } from 'react';

/** The visitor's own search report. It lives in this tab and is never stored or sent. */
export interface Visit {
  clicks: number;
  position: number;
}

export const LAST_PLACE = 10;
const start: Visit = { clicks: 0, position: LAST_PLACE };
let visit = start;
const listeners = new Set<() => void>();

export function updateVisit(change: Partial<Visit>) {
  visit = { ...visit, ...change };
  for (const listener of listeners) listener();
}

export const currentVisit = () => visit;

export const useVisit = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    currentVisit,
    () => start,
  );
