import Image from "next/image";
import type { HomeContent } from "@/content/home";
import styles from "./Business.module.scss";

type Props = { content: HomeContent["business"]; email: string };

export function Business({ content, email }: Props) {
  const [partition, screen] = content.images;

  return (
    <section id="foretag" className={styles.section}>
      <div className={styles.images}>
        <Image {...partition} alt={partition.alt} sizes="(min-width: 1100px) 45vw, 72vw" />
        <Image {...screen} alt={screen.alt} sizes="(min-width: 1100px) 16vw, 26vw" />
      </div>
      <div className={styles.text}>
        <h2>{content.title}</h2>
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <a href={`mailto:${email}?subject=${encodeURIComponent("Offert, företag")}`}>
          Mejla ritning
        </a>
      </div>
    </section>
  );
}
