import { site } from '@/config/site';
import { Awning } from './Awning';
import styles from './Contact.module.css';
import { CartBack, CartFront, Heap } from './Stall/CartDrawing';

export function Contact() {
  return (
    <>
      <Awning one="green" two="white" />
      <section className={styles.section} id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <h2 id="contact-title">What are you selling?</h2>
          <div className={styles.words}>
            <p className="lede">
              Tell me what it is and who should hear about it. I’ll look at your site and tell you what I’d fix first.
              I’m open to freelance work, remote roles and good teams.
            </p>
            <p className={styles.actions}>
              {site.email && (
                <a className="button" href={`mailto:${site.email}`}>
                  Email me
                </a>
              )}
              <a className="button" href={site.linkedin}>
                Message me on LinkedIn
              </a>
            </p>
          </div>
        </div>
        <div className={styles.street} aria-hidden="true">
          <div className={styles.cart}>
            <CartBack level={6} />
            <Heap />
            <CartFront />
          </div>
        </div>
      </section>
      <footer className={styles.footer}>
        <div className={`wrap ${styles.foot}`}>
          <p>
            {site.name}, {site.city}, India
          </p>
          <p className="small">
            Lettering is Mogra by Lipi Raval, made for Gujarati signs. Text is Anek by Ek Type. No cookies, no trackers.
          </p>
          <p>
            <a href="#top">Back to the top</a>
          </p>
        </div>
      </footer>
    </>
  );
}
