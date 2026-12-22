import { useSyncExternalStore } from 'react';

export interface Visit {
  bytes: number;
  files: number;
  /** Largest Contentful Paint of the first page in milliseconds, where the browser reports it. */
  lcp: number | null;
  cls: number | null;
  /** Slowest interaction so far, in milliseconds. */
  slowestInteraction: number | null;
}

interface LayoutShift extends PerformanceEntry {
  value: number;
  hadRecentInput: boolean;
}

interface InteractionEntry extends PerformanceEntry {
  interactionId?: number;
}

let visit: Visit | null = null;
const listeners = new Set<() => void>();

function update(change: Partial<Visit>): void {
  const empty: Visit = { bytes: 0, files: 0, lcp: null, cls: null, slowestInteraction: null };
  visit = { ...(visit ?? empty), ...change };
  for (const listener of listeners) listener();
}

const supports = (type: string) =>
  typeof PerformanceObserver !== 'undefined' && PerformanceObserver.supportedEntryTypes.includes(type);

function watch(
  type: string,
  read: (entries: PerformanceEntry[]) => void,
  options?: PerformanceObserverInit & { durationThreshold?: number },
): void {
  if (!supports(type)) return;
  new PerformanceObserver((list) => read(list.getEntries())).observe({ type, buffered: true, ...options });
}

function countFiles(): void {
  const entries = [
    ...performance.getEntriesByType('navigation'),
    ...performance.getEntriesByType('resource'),
  ] as PerformanceResourceTiming[];
  update({
    // Compressed size, which stays the same when a file comes from the cache.
    bytes: entries.reduce((total, entry) => total + entry.encodedBodySize, 0),
    files: entries.length,
  });
}

/** Reads the browser's own measurements of this visit. Nothing is sent anywhere. */
function startObserving(): void {
  if (supports('layout-shift')) update({ cls: 0 });
  watch('resource', countFiles);
  watch('largest-contentful-paint', (entries) => {
    const last = entries.at(-1);
    if (last) update({ lcp: last.startTime });
  });
  watch('layout-shift', (entries) => {
    const added = (entries as LayoutShift[])
      .filter((shift) => !shift.hadRecentInput)
      .reduce((total, shift) => total + shift.value, 0);
    if (added > 0) update({ cls: (visit?.cls ?? 0) + added });
  });
  watch(
    'event',
    (entries) => {
      const durations = (entries as InteractionEntry[])
        .filter((entry) => entry.interactionId)
        .map((entry) => entry.duration);
      const slowest = Math.max(visit?.slowestInteraction ?? 0, ...durations);
      if (slowest > (visit?.slowestInteraction ?? 0)) update({ slowestInteraction: slowest });
    },
    { durationThreshold: 16 },
  );
}

let observing = false;

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (!observing) {
    observing = true;
    startObserving();
  }
  return () => listeners.delete(listener);
}

/** Null during the static build and until the browser has something to report. */
export const useVisit = () =>
  useSyncExternalStore(
    subscribe,
    () => visit,
    () => null,
  );

export const formatBytes = (bytes: number) => `${Math.round(bytes / 1024)} KB`;

export const formatTime = (ms: number) =>
  ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`;
