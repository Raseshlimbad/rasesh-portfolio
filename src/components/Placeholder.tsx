import type { ReactNode } from 'react';

/** Dummy text. The attribute gives it an unfinished look and blocks a production build. */
export function Placeholder({ children }: { children: ReactNode }) {
  return <p data-placeholder>{children}</p>;
}
