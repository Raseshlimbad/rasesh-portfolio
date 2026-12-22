import { ViewTransition, type ReactNode } from 'react';

/** A template is new on every navigation, so the old page can leave while the next one arrives. */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
