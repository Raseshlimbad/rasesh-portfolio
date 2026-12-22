export interface Visit {
  bytes: number;
  files: number;
  /** Largest Contentful Paint in milliseconds, where the browser reports it. */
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

const supports = (type: string) =>
  'PerformanceObserver' in window && PerformanceObserver.supportedEntryTypes.includes(type);

/** Reads the browser's own measurements of this visit. Nothing is sent anywhere. */
export function observeVisit(onChange: (visit: Visit) => void): void {
  const visit: Visit = {
    bytes: 0,
    files: 0,
    lcp: null,
    cls: supports('layout-shift') ? 0 : null,
    slowestInteraction: null,
  };

  const countFiles = () => {
    const entries = [
      ...performance.getEntriesByType('navigation'),
      ...performance.getEntriesByType('resource'),
    ] as PerformanceResourceTiming[];
    // Compressed size, which stays the same when a file comes from the cache.
    visit.bytes = entries.reduce((total, entry) => total + entry.encodedBodySize, 0);
    visit.files = entries.length;
    onChange(visit);
  };

  const watch = (type: string, read: (entry: PerformanceEntry) => void, options = {}) => {
    if (!supports(type)) return;
    new PerformanceObserver((list) => {
      list.getEntries().forEach(read);
      onChange(visit);
    }).observe({ type, buffered: true, ...options });
  };

  watch('largest-contentful-paint', (entry) => {
    visit.lcp = entry.startTime;
  });
  watch('layout-shift', (entry) => {
    const shift = entry as LayoutShift;
    if (!shift.hadRecentInput) visit.cls = (visit.cls ?? 0) + shift.value;
  });
  watch(
    'event',
    (entry) => {
      const { interactionId, duration } = entry as InteractionEntry;
      if (interactionId) visit.slowestInteraction = Math.max(visit.slowestInteraction ?? 0, duration);
    },
    { durationThreshold: 16 },
  );

  if (document.readyState === 'complete') countFiles();
  else window.addEventListener('load', () => setTimeout(countFiles), { once: true });
}

export const formatBytes = (bytes: number) => `${Math.round(bytes / 1024)} KB`;
export const formatTime = (ms: number) =>
  ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`;

export function mountFooterReport(): void {
  const target = document.querySelector('[data-site-report]');
  if (!target) return;

  observeVisit(({ bytes, files, lcp }) => {
    if (!bytes) return;
    const speed = lcp === null ? '' : `, and its main content took ${formatTime(lcp)} to appear for you`;
    target.textContent = `This page weighs ${formatBytes(bytes)} in ${files} files${speed}.`;
  });
}
