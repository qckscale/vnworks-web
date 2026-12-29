import { PortableText } from "next-sanity";
import Link from "next/link";
import {
  categoryHref,
  categoryTitle,
  isWide,
  type Arbete,
  type ArbeteSummary,
} from "@/content/arbeten";
import type { Phone } from "@/content/settings";
import { ArbeteGrid } from "./ArbeteGrid";
import { Gallery } from "./Gallery";
import styles from "./ArbeteDetail.module.scss";

type Props = { arbete: Arbete; similar: ArbeteSummary[]; phone: Phone };

export function ArbeteDetail({ arbete, similar, phone }: Props) {
  const { title, category, area, excerpt, images, body } = arbete;
  const wide = isWide(images[0]);

  return (
    <main id="innehall">
      <article className={wide ? `${styles.article} ${styles.wide}` : styles.article}>
        <header className={styles.header}>
          <nav aria-label="Brödsmulor">
            <ol className={styles.crumbs}>
              <li>
                <Link href="/arbeten">Arbeten</Link>
              </li>
              <li>
                <Link href={categoryHref(category)}>{categoryTitle(category)}</Link>
              </li>
            </ol>
          </nav>
          <h1>{title}</h1>
          <p className={styles.lead}>{excerpt}</p>
          {area && <p className={styles.area}>Område: {area}</p>}
        </header>
        <div className={styles.images}>
          <Gallery images={images} />
        </div>
        <div className={styles.text}>
          {body.length > 0 && (
            <div className={styles.body}>
              <PortableText value={body} />
            </div>
          )}
          <div className={styles.actions}>
            <Link href="/#kontakt" className={styles.offer}>
              Begär offert
            </Link>
            <a href={phone.href} className={styles.phone}>
              Ring {phone.display}
            </a>
          </div>
        </div>
      </article>

      {similar.length > 0 && (
        <section className={styles.similar}>
          <div className={styles.similarInner}>
            <h2>Fler arbeten</h2>
            <ArbeteGrid arbeten={similar} />
            <Link href="/arbeten" className={styles.all}>
              Se alla arbeten
            </Link>
          </div>
        </section>
      )}

      <section className={styles.contact}>
        <div className={styles.contactInner}>
          <div>
            <h2>Har du ett liknande jobb?</h2>
            <p>Skicka en bild och ungefärliga mått, så kan vi räkna på det.</p>
          </div>
          <Link href="/#kontakt">Begär offert</Link>
        </div>
      </section>
    </main>
  );
}
