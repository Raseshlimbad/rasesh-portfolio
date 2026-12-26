'use client';

import { useVisit } from '@/lib/visit';

/** Pays off the small search report at the top of the page. */
export function Tally() {
  const { clicks } = useVisit();
  if (clicks < 3) return null;
  return <>You have clicked {clicks} times on this page. Your website could use visitors like you.</>;
}
