import Image from "next/image";
import Link from "next/link";
import { isWide, type ArbeteSummary } from "@/content/arbeten";
import styles from "./ArbeteGrid.module.scss";

type Props = {
  arbeten: ArbeteSummary[];
  /** Rubriknivån på korten, en under rubriken som rutnätet ligger under. */
  heading?: "h2" | "h3";
  /** Sätts när rutnätet ligger högst upp på sidan, så att första bilden laddas direkt. */
  eager?: boolean;
  /** Läggs sist i rutnätet. */
  children?: React.ReactNode;
};

export function ArbeteGrid({ arbeten, heading: Heading = "h3", eager, children }: Props) {
  return (
    <div className={styles.wrap}>
      <ul className={styles.grid}>
        {arbeten.map(({ slug, title, area, excerpt, cover }, index) => {
          const wide = isWide(cover);
          return (
            <li key={slug} className={wide ? `${styles.card} ${styles.wide}` : styles.card}>
              <div className={styles.image}>
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  fill
                  sizes={
                    wide ? "(min-width: 1100px) 48vw, 100vw" : "(min-width: 1100px) 24vw, 50vw"
                  }
                  loading={eager && index === 0 ? "eager" : "lazy"}
                  placeholder={cover.blur ? "blur" : "empty"}
                  blurDataURL={cover.blur}
                  style={{ objectPosition: cover.position }}
                />
              </div>
              <Heading className={styles.title}>
                <Link href={`/arbeten/${slug}`}>{title}</Link>
              </Heading>
              <p>
                {area && `${area}. `}
                {excerpt}
              </p>
            </li>
          );
        })}
        {children}
      </ul>
    </div>
  );
}
