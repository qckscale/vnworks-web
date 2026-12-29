import type { HomeContent } from "@/content/home";
import { GlassShape } from "./GlassShape";
import styles from "./Services.module.scss";

export function Services({ content }: { content: HomeContent["services"] }) {
  return (
    <section id="tjanster" className={styles.section}>
      <h2>{content.title}</h2>
      <ul className={styles.list}>
        {content.items.map((item) => (
          <li key={item.shape}>
            <div className={styles.shape}>
              <GlassShape shape={item.shape} />
            </div>
            <div className={styles.text}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
