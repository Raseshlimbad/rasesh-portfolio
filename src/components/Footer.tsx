import { navigation } from '@/config/navigation';
import { site } from '@/config/site';
import Link from 'next/link';
import styles from './Footer.module.css';
import { SiteReport } from './SiteReport';

export function Footer() {
  return (
    <footer className={`${styles.footer} no-print`}>
      <div className={`wrap ${styles.inner}`}>
        <p className={styles.report}>
          <SiteReport />
        </p>
        <p>
          <Link href="/performance/">How this site performs</Link>
        </p>
        <nav aria-label="Footer">
          <ul role="list" className={styles.list}>
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
            <li>
              <a href={site.linkedin} rel="me">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} rel="me">
                GitHub
              </a>
            </li>
          </ul>
        </nav>
        <p className={styles.small}>
          {site.name}, {site.city}, {site.country}
        </p>
      </div>
    </footer>
  );
}
