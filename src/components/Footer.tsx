import { site } from '@/config/site';
import styles from './Footer.module.css';
import { Stretch } from './Stretch';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <p className={styles.reach}>
            <span>Email</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p className={styles.reach}>
            <span>LinkedIn</span>
            <a href={site.linkedin}>rasesh-limbad</a>
          </p>
          <p className={styles.reach}>
            <span>Based in</span>
            {site.city}, India
          </p>
        </div>
        <div className={styles.name} aria-hidden="true">
          <Stretch lines={[site.name]} />
        </div>
        <div className={styles.end}>
          <p>{site.name}: freelance SEO, content, social media and email</p>
          <p>No cookies, no trackers</p>
          <p>
            <a href="#top">Back to the top</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
