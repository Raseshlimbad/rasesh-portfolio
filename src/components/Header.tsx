import { site } from '@/config/site';
import styles from './Header.module.css';
import { ThemeSwitch } from './ThemeSwitch';
import { VisitReport } from './VisitReport';

const links = [
  { label: 'Results', href: '/#results' },
  { label: 'Services', href: '/#services' },
  { label: 'Social', href: '/#social' },
  { label: 'Code', href: '/#code' },
  { label: 'Questions', href: '/#questions' },
];

export function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.name} href="/">
        {site.name}
      </a>
      <VisitReport className={styles.visit} />
      <nav aria-label="Main" className={styles.nav}>
        {links.map(({ label, href }) => (
          <a key={href} className={styles.link} href={href}>
            {label}
          </a>
        ))}
        <a className={styles.contact} href="/#contact">
          Contact
        </a>
      </nav>
      <ThemeSwitch className={styles.theme} />
    </header>
  );
}
