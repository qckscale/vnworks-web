import type { FaqItem } from "@/content/settings";
import styles from "./Faq.module.scss";

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <section id="fragor" className={styles.section}>
      <div className={styles.inner}>
        <h2>Vanliga frågor</h2>
        <div className={styles.list}>
          {items.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
