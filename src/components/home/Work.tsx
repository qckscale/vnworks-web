import Image from "next/image";
import type { Arbete, HomeContent } from "@/content/home";
import styles from "./Work.module.scss";

type Props = { content: HomeContent["work"]; arbeten: Arbete[] };

export function Work({ content, arbeten }: Props) {
  return (
    <section id="arbeten" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2>{content.title}</h2>
          <p>{content.lead}</p>
        </div>
        {/* Korten länkas till /arbeten/[slug] när detaljsidorna finns (fas 2B). */}
        <div className={styles.gridWrap}>
          <ul className={styles.grid}>
            {arbeten.map((arbete) => {
              const [cover] = arbete.images;
              const wide = cover.width > cover.height;
              return (
                <li key={arbete.slug} className={wide ? styles.wide : undefined}>
                  <div className={styles.image}>
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes={
                        wide ? "(min-width: 1100px) 48vw, 100vw" : "(min-width: 1100px) 24vw, 50vw"
                      }
                    />
                  </div>
                  <h3>{arbete.title}</h3>
                  <p>{arbete.excerpt}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
