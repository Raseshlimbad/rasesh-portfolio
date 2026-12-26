import { emailAbout, site } from '@/config/site';
import { Arrow } from '../Arrow';
import styles from './Contact.module.css';
import { CopyEmail } from './CopyEmail';
import { Tally } from './Tally';

const steps = [
  { name: 'Send me your website', text: 'One line about what you sell and who should find it is enough.' },
  { name: 'I look at it properly', text: 'I tell you what I would fix first, and why.' },
  { name: 'We agree on the work', text: 'One job or all six. I do it, and show you the numbers after.' },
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
        <p className={styles.email}>
          <a href={emailAbout('My website')}>{site.email}</a>
        </p>
        <p className={styles.actions}>
          <CopyEmail email={site.email} />
          <a className="button plain" href={site.linkedin}>
            Message me on LinkedIn
            <Arrow />
          </a>
        </p>
      </div>
    </section>
  );
}
