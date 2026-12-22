import { PageIntro } from '@/components/PageIntro';
import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page Not Found | Rasesh Limbad',
  description: 'This page doesn’t exist, or it has moved.',
};

export default function NotFound() {
  return (
    <PageIntro heading="This page isn’t here">
      <p>
        The address may have changed, or it never existed. Broken links are the kind of thing I fix,
        so if one of mine sent you here, please tell me.
      </p>
      <p className={styles.links}>
        <Link href="/">Home</Link>
        <Link href="/work/">Work</Link>
        <Link href="/contact/">Contact</Link>
      </p>
    </PageIntro>
  );
}
