import Image from "next/image";
import type { HomeContent } from "@/content/home";
import type { Phone } from "@/content/settings";
import styles from "./Hero.module.scss";

type Props = { content: HomeContent["hero"]; phone: Phone };

// Glasets kontur, kalkerad från bastu-stenhall.jpg i ett rutnät på 1000 × 1280.
// Byts bilden måste konturen ritas om.
const PANE =
  "M108 22 L812 180 L872 1070 L591 1150 L591 1172 L515 1197 C500 1170 478 1146 440 1120 C404 1092 384 1078 350 1058 C312 1030 286 1006 256 988 C236 976 214 982 194 990 C178 990 168 978 154 968 L152 915 L130 450 Z";

export function Hero({ content, phone }: Props) {
  const { image } = content;

  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1>{content.title}</h1>
        <p>{content.lead}</p>
        <div className={styles.actions}>
          <a href="#kontakt" className={styles.primary}>
            Begär offert
          </a>
          <a href={phone.href} className={styles.secondary}>
            Ring {phone.display}
          </a>
        </div>
      </div>
      <figure className={styles.figure}>
        <div className={styles.stage}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1100px) 45vw, 100vw"
            preload
            fetchPriority="high"
          />
          {/* slice beskär på samma sätt som object-fit: cover med nederkanten fast, så konturen ligger kvar på glaset. */}
          <svg
            viewBox="0 0 1000 1280"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className={styles.room}
              fillRule="evenodd"
              d={`M-900 -900H1900V2180H-900Z ${PANE}`}
            />
            <path className={styles.cover} d={PANE} />
            <path className={styles.outline} d={PANE} pathLength={1} />
          </svg>
        </div>
        <figcaption>{content.caption}</figcaption>
      </figure>
    </section>
  );
}
