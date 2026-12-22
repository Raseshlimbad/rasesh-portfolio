import { navigation } from '@/config/navigation';
import { site } from '@/config/site';
import styles from './Header.module.css';
import { NavLink } from './NavLink';

export function Header() {
  return (
    <header className={`wrap ${styles.header}`}>
      <NavLink href="/" className={styles.name}>
        {site.name}
      </NavLink>
      <nav aria-label="Main" className="no-print">
        <ul role="list" className={styles.list}>
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <NavLink href={href} className={styles.link}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
