import { ContactForm } from "@/components/contact/ContactForm";
import type { HomeContent } from "@/content/home";
import type { SiteSettings } from "@/content/settings";
import styles from "./Contact.module.scss";

type Props = { content: HomeContent["contact"]; settings: SiteSettings };

export function Contact({ content, settings }: Props) {
  const { phone, email } = settings;
  const mailto = `mailto:${email}?subject=${encodeURIComponent("Offertförfrågan")}`;

  return (
    <section id="kontakt" className={styles.section}>
      <div className={styles.inner}>
        <div>
          <h2>{content.title}</h2>
          <p className={styles.lead}>{content.lead}</p>
          <a href={phone.href} className={styles.phone}>
            {phone.display}
          </a>
          <a href={mailto} className={styles.mail}>
            {email}
          </a>
          <div className={styles.checklist}>
            <h3>{content.checklistTitle}</h3>
            <ul>
              {content.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
              <li>
                {content.attachments} <a href={mailto}>{email}</a>.
              </li>
            </ul>
          </div>
        </div>
        <ContactForm content={content.form} settings={{ phone, email }} mailto={mailto} />
      </div>
    </section>
  );
}
