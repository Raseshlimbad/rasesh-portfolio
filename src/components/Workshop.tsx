import inblog from '@/assets/projects/inblog.webp';
import presai from '@/assets/projects/presai.webp';
import { site } from '@/config/site';
import { otherProjects, path, projects } from '@/data/projects';
import Image from 'next/image';
import styles from './Workshop.module.css';

const images = { presai, inblog };

/** Development comes second: it explains why the fixes get made. */
export function Workshop() {
  return (
    <section className={styles.section} id="code" aria-labelledby="code-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="code-title">I used to build the carts</h2>
          <p className="lede">
            Before marketing I was a full-stack developer. So when a page is slow or a redirect is broken, I don’t raise
            a ticket. I open the code. These are some things I built.
          </p>
        </div>
        <ul role="list" className={styles.projects}>
          {projects.map(({ name, summary, stack, image, alt }) => (
            <li key={name}>
              <Image src={images[image]} alt={alt} sizes="(min-width: 60rem) 40rem, 92vw" />
              <h3>{name}</h3>
              <p>{summary}</p>
              <p className="small">{stack}</p>
            </li>
          ))}
        </ul>
        <ul role="list" className={styles.others}>
          {otherProjects.map(({ name, summary }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{summary}</p>
            </li>
          ))}
        </ul>
        <p>
          More code is on <a href={site.github}>my GitHub</a>.
        </p>
        <h3 className={styles.roadTitle}>The road here</h3>
        <ol role="list" className={styles.road}>
          {path.map(({ when, what, where }) => (
            <li key={what}>
              <span className="small">{when}</span>
              <strong>{what}</strong>
              <span>{where}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
