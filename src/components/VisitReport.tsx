'use client';

import { useVisit } from '@/lib/visit';

/** A tiny search report about this visit: scrolling improves the position, clicking adds clicks. */
export function VisitReport({ className }: { className: string }) {
  const { clicks, position } = useVisit();
  return (
    <p className={className} aria-hidden="true">
      <span>
        Position <b key={position}>{position}</b>
      </span>
      <span>
        Clicks <b key={clicks}>{clicks}</b>
      </span>
    </p>
  );
}
