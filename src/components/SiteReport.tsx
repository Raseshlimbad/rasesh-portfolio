'use client';

import { formatBytes, formatTime, useVisit } from '@/hooks/use-visit';

/** One honest sentence about what this visit has cost the visitor. */
export function SiteReport() {
  const visit = useVisit();
  if (!visit?.bytes) {
    return 'I look after this site the way I would look after yours. Its speed and weight are open to check.';
  }
  const { bytes, files, lcp } = visit;
  const speed = lcp === null ? '' : `, and the first page took ${formatTime(lcp)} to appear`;
  return `This site has sent you ${formatBytes(bytes)} in ${files} files so far${speed}.`;
}
