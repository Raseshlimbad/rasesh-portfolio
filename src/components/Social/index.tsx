import { covers } from '@/assets/videos';
import { openings, pinpointLaunch, postWindows, videos } from '@/data/social';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import styles from './Social.module.css';

const half = Math.ceil(videos.length / 2);

function Reel({ from, to, back }: { from: number; to: number; back?: boolean }) {
  return (
    <ul role="list" className={styles.reel} data-back={back || undefined}>
      {videos.slice(from, to).map(({ id, title }) => (
        <li key={id}>
          <Image src={covers[id]} alt="" sizes="20rem" />
          <span>{title}</span>
        </li>
      ))}
    </ul>
  );
}

export function Social() {
  return (
    <section className={`sheet ${styles.section}`} id="social" aria-labelledby="social-title">
      <div className="wrap">
        <div className="head">
          <h2 id="social-title">From 7 posts a month to 26</h2>
          <p className="lede">
            A brand that posts once in a while is easy to forget. I took over VGD Technologies’ LinkedIn page in
            October, planned a month at a time, and made it show up.
          </p>
        </div>

        <figure className={styles.posts}>
          <ol role="list">
            {postWindows.map((window) => (
              <li key={window.label} data-mine={'mine' in window || undefined}>
                <b>{window.posts}</b>
                <span className={styles.stack} aria-hidden="true">
                  {Array.from({ length: window.posts }, (_, index) => (
                    <i key={index} style={{ '--n': index } as CSSProperties} />
                  ))}
                </span>
                <span className={styles.when}>{window.label}</span>
              </li>
            ))}
          </ol>
          <figcaption className="small">
            Posts on the company page in each 30 days, counted on 26 December 2026. Blue is since I took over. About 20
            of the newest are swipe-through carousels.
          </figcaption>
        </figure>

        <h3 className={styles.sub}>First lines that make people read the second</h3>
        <ul role="list" className={styles.openings}>
          {openings.map(({ text, about }) => (
            <li key={about}>
              <q>{text}</q>
              <span>{about}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.cinema}>
        <div className={`wrap ${styles.launch}`}>
          <h3>
            {pinpointLaunch.videos} how-to videos in {pinpointLaunch.days} days
          </h3>
          <p>
            Made for PinPoint, starting from nothing on 10 December. Each video teaches one job in under a minute, and
            sits on the page that answers the same question. On LinkedIn alone, those {pinpointLaunch.days} days brought{' '}
            {pinpointLaunch.shown} impressions, {pinpointLaunch.clicks} clicks and {pinpointLaunch.reactions} reactions.
          </p>
        </div>
        <div className={styles.reels}>
          <Reel from={0} to={half} />
          <Reel from={half} to={videos.length} back />
        </div>
      </div>
    </section>
  );
}
