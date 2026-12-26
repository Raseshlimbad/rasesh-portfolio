import { site } from '@/config/site';
import styles from './Header.module.css';

const links = [
  { label: 'Results', href: '/#results' },
  { label: 'Social', href: '/#social' },
  { label: 'Services', href: '/#services' },
  { label: 'Code', href: '/#code' },
];

export function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.name} href="/">
        {site.name}
      </a>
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
    </header>
  );
}
