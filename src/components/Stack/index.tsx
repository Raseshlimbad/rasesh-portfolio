import inblog from '@/assets/projects/inblog.webp';
import presai from '@/assets/projects/presai.webp';
import { site } from '@/config/site';
import { path, projects } from '@/data/projects';
import Image, { type StaticImageData } from 'next/image';
import type { CSSProperties } from 'react';
import { Sketch } from './Sketch';
import styles from './Stack.module.css';

const screens: Partial<Record<string, StaticImageData>> = { presai, inblog };

/** Development comes second: each project is pulled apart into the layers it was built from. */
export function Stack() {
  return (
    <section className={`sheet ${styles.section}`} id="code" aria-labelledby="code-title">
      <div className="wrap">
        <div className="head">
          <h2 id="code-title">Full-stack, taken apart</h2>
          <p className="lede">
            I was a full-stack developer before marketing. So when a page is slow or a redirect is broken, I open the
            code. Pick something I built and look inside.
          </p>
        </div>
        <div className={styles.bench}>
          <fieldset className={styles.names}>
            <legend className="visually-hidden">Project</legend>
            {projects.map(({ slug, name }, index) => (
              <label key={slug}>
                <input type="radio" name="project" value={slug} defaultChecked={index === 0} />
                {name}
              </label>
            ))}
          </fieldset>
          {projects.map(({ slug, name, summary, layers, alt }) => {
            const screen = screens[slug];
            return (
              <article key={slug} className={styles.project} data-project={slug} aria-label={name}>
                <p className={styles.summary}>{summary}</p>
                <div className={styles.stage} style={{ '--count': layers.length } as CSSProperties} data-cue="Pull a layer">
                  <div className={styles.model}>
                    {layers.map(({ part, tools }, index) => (
                      <div
                        key={part}
                        className={styles.slab}
                        data-layer={index}
                        style={{ '--n': index } as CSSProperties}
                      >
                        {index === 0 ? (
                          screen ? (
                            <Image src={screen} alt={alt ?? ''} sizes="28rem" />
                          ) : (
                            <Sketch of={slug} />
                          )
                        ) : (
                          <span aria-hidden="true">{tools}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <ol role="list" className={styles.labels}>
                    {layers.map(({ part, tools }, index) => (
                      <li key={part} data-layer={index} style={{ '--n': index } as CSSProperties}>
                        <b>{part}</b>
                        <span>{tools}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                {!screen && <p className={`small ${styles.note}`}>The top layer is a sketch, not a screenshot.</p>}
              </article>
            );
          })}
        </div>
        <div className={styles.road}>
          <h3>How I got here</h3>
          <ol role="list">
            {path.map(({ when, what, where }) => (
              <li key={what}>
                <span className="small">{when}</span>
                <strong>{what}</strong>
                <span>{where}</span>
              </li>
            ))}
          </ol>
          <p>
            More code is on <a href={site.github}>my GitHub</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
