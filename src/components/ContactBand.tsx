import Link from 'next/link';
import styles from './ContactBand.module.css';

export function ContactBand({ heading = 'Something on your site not adding up?' }: { heading?: string }) {
  return (
    <section className={`wrap section no-print ${styles.band}`}>
      <h2 className="settle">{heading}</h2>
      <p className="lede">
        Send me the address and tell me what’s bothering you. I’ll read it properly before I reply.
      </p>
      <p>
        <Link className="button" href="/contact/">
          Tell me about your site
        </Link>
      </p>
    </section>
  );
}
