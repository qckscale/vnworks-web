import Image from "next/image";
import type { HomeContent } from "@/content/home";
import styles from "./Process.module.scss";

// Kalkerat från dusch-snedtak.jpg i ett rutnät på 1000 × 1485, så att ritningen,
// glaset och fotot ligger på exakt samma plats i de tre stegen.
const DOOR = "M404 358 L718 84 L980 130 L848 1258 L446 1468 Z";
const SIDE = "M258 440 L404 358 L446 1468 L312 1040 Z";
const ROOM =
  "M0 638 L718 70 L905 0 M75 1110 L578 963 L848 1258 L1000 1180 M578 963 L584 255 M980 130 L1000 122";

// Måttlinje med snedstreck i ändarna, som på en ritning. Inga siffror: måtten är inte kända.
function Dimension({ from, to }: { from: [number, number]; to: [number, number] }) {
  const tick = ([x, y]: [number, number]) => `M${x - 14} ${y + 14} L${x + 14} ${y - 14}`;
  return (
    <path
      className={styles.dimension}
      d={`M${from.join(" ")} L${to.join(" ")} ${tick(from)} ${tick(to)}`}
    />
  );
}

export function Process({ content }: { content: HomeContent["process"] }) {
  const [measure, order, mount] = content.steps;

  return (
    <section id="sa-gar-det-till" className={styles.section}>
      <div className={styles.intro}>
        <h2>{content.title}</h2>
        <p>{content.lead}</p>
      </div>
      <ol className={styles.steps}>
        <li>
          <div className={styles.frame}>
            <svg viewBox="0 0 1000 1485" aria-hidden="true" focusable="false">
              <path className={styles.room} d={ROOM} />
              <path className={styles.opening} d={DOOR} />
              <path className={styles.opening} d={SIDE} />
              <Dimension from={[352, 304]} to={[666, 30]} />
              <Dimension from={[906, 1266]} to={[1038, 138]} />
              <Dimension from={[476, 1530]} to={[878, 1320]} />
            </svg>
          </div>
          <div>
            <h3>{measure.title}</h3>
            <p>{measure.text}</p>
          </div>
        </li>
        <li>
          <div className={styles.frame}>
            <svg viewBox="0 0 1000 1485" aria-hidden="true" focusable="false">
              <path className={styles.glass} d={SIDE} />
              <path className={styles.glass} d={DOOR} />
              <path className={styles.shine} d="M560 700 L760 470 M560 800 L810 512" />
            </svg>
          </div>
          <div>
            <h3>{order.title}</h3>
            <p>{order.text}</p>
          </div>
        </li>
        <li>
          <div className={styles.frame}>
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              sizes="(min-width: 768px) 33vw, 40vw"
            />
          </div>
          <div>
            <h3>{mount.title}</h3>
            <p>{mount.text}</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
