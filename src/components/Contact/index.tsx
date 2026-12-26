import { site } from '@/config/site';
import { Arrow } from '../Arrow';
import styles from './Contact.module.css';
import { ContactForm } from './ContactForm';
import { CopyEmail } from './CopyEmail';
import { Tally } from './Tally';

const steps = [
  { name: 'Send me your website', text: 'One line about what you sell and who should find it is enough.' },
  { name: 'I look at it properly', text: 'I tell you what I would fix first, and why.' },
  { name: 'We agree on the work', text: 'One job or all eight. I do it, and show you the numbers after.' },
];

export function Contact() {
  return (
    <section className={`sheet ${styles.section}`} id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="head">
          <h2 id="contact-title">Let’s get you found</h2>
          <p className="lede">
            I’m open to freelance projects, remote roles and good teams. <Tally />
          </p>
        </div>
        <ol role="list" className={styles.steps}>
          {steps.map(({ name, text }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <div className={styles.desk}>
          <div className={styles.paper}>
            {/* Where the mail handler sends a browser that runs no scripts. */}
            <p id="sent" className={styles.note}>
              Your message has arrived. I will write back to the address you gave.
            </p>
            <p id="not-sent" className={styles.note}>
              The message did not go through. Please write to <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <ContactForm />
          </div>
          <div className={styles.direct}>
            <h3>Or write to me directly</h3>
            <p className={styles.email}>
              <a href={`mailto:${site.email}`}>
                {site.email.split('@')[0]}
                <wbr />@{site.email.split('@')[1]}
              </a>
            </p>
            <p className={styles.actions}>
              <CopyEmail email={site.email} />
              <a className="button plain" href={site.linkedin}>
                LinkedIn
                <Arrow />
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
