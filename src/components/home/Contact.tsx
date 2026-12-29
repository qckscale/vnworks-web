import type { HomeContent, SiteSettings } from "@/content/home";
import styles from "./Contact.module.scss";

type Props = { content: HomeContent["contact"]; settings: SiteSettings };

export function Contact({ content, settings }: Props) {
  const mailto = `mailto:${settings.email}?subject=${encodeURIComponent("Offertförfrågan")}`;

  return (
    <section id="kontakt" className={styles.section}>
      <div className={styles.inner}>
        <div>
          <h2>{content.title}</h2>
          <p className={styles.lead}>{content.lead}</p>
          <a href={settings.phone.href} className={styles.phone}>
            {settings.phone.display}
          </a>
          <a href={mailto} className={styles.mail}>
            {settings.email}
          </a>
        </div>
        {/* Formuläret (fas 2C) tar den här kolumnen, med checklistan ovanför fälten. */}
        <div className={styles.aside}>
          <h3>{content.checklistTitle}</h3>
          <ul>
            {content.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
