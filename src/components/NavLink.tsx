'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

interface Props {
  href: string;
  className?: string;
  children: ReactNode;
}

/** A link that knows whether it points at this page, or at the section this page is in. */
export function NavLink({ href, className, children }: Props) {
  const path = usePathname();
  const inSection = href !== '/' && path.startsWith(href);
  return (
    <Link href={href} className={className} aria-current={path === href ? 'page' : inSection || undefined}>
      {children}
    </Link>
  );
}
