import { channels, openings, pinpointLaunch, postWindows, videos } from '@/data/social';
import Image from 'next/image';
import { Awning } from './Awning';
import styles from './Social.module.css';
import { covers } from '@/assets/videos';

const half = Math.ceil(videos.length / 2);

function Reel({ from, to, back }: { from: number; to: number; back?: boolean }) {
  return (
    <ul role="list" className={styles.reel} data-back={back || undefined}>
      {videos.slice(from, to).map(({ id, title }) => (
        <li key={id}>
          <a href={`https://www.youtube.com/watch?v=${id}`}>
            <Image src={covers[id]} alt="" sizes="20rem" />
            <span>{title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Social() {
  return (
    <>
      <Awning one="cobalt" two="white" />
      <section className={styles.section} id="social" aria-labelledby="social-title">
        <div className="wrap">
          <div className={styles.head}>
            <h2 id="social-title">Same corner, every morning</h2>
            <p className="lede">
              A seller who shows up once a week is a stranger. I took over VGD Technologies’ LinkedIn page in October,
              planned a month at a time, and made it show up.
            </p>
          </div>

          <figure className={styles.posts}>
            <ol role="list">
              {postWindows.map((window) => (
                <li key={window.label} data-mine={'mine' in window || undefined}>
                  <b>{window.posts}</b>
                  <span className={styles.stack} aria-hidden="true">
                    {Array.from({ length: window.posts }, (_, index) => (
                      <i key={index} />
                    ))}
                  </span>
                  <span className={styles.when}>{window.label}</span>
                </li>
              ))}
            </ol>
            <figcaption className="small">
              Posts on the company page in each 30 days, counted on 26 December 2026. Pink is since I took over. About
              20 of the newest are swipe-through carousels.
            </figcaption>
          </figure>

          <h3 className={styles.sub}>First lines, because nobody reads the second one first</h3>
          <ul role="list" className={styles.openings}>
            {openings.map(({ text, about, href }) => (
              <li key={href}>
                <a href={href}>
                  <q>{text}</q>
                  <span>{about}, on LinkedIn</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.cinema}>
          <div className={`wrap ${styles.launch}`}>
            <h3>
              Then PinPoint got its own channel: {pinpointLaunch.videos} videos in {pinpointLaunch.days} days
            </h3>
            <p>
              Started from nothing on 10 December. Each video teaches one job in five steps and under a minute, and sits
              on the page that answers the same question. On LinkedIn alone, the first {pinpointLaunch.days} days
              brought {pinpointLaunch.shown} impressions, {pinpointLaunch.clicks} clicks and {pinpointLaunch.reactions}{' '}
              reactions.
            </p>
          </div>
          <div className={styles.reels}>
            <Reel from={0} to={half} />
            <Reel from={half} to={videos.length} back />
          </div>
          <p className={`wrap ${styles.channels}`}>
            Watch or follow on{' '}
            {channels.map(({ name, href }, index) => (
              <span key={name}>
                {index > 0 && (index === channels.length - 1 ? ' and ' : ', ')}
                <a href={href}>{name}</a>
              </span>
            ))}
            .
          </p>
        </div>
      </section>
    </>
  );
}
