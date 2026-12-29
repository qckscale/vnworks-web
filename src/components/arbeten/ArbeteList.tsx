import Link from "next/link";
import {
  categoryHref,
  categoryTitle,
  usedCategories,
  type ArbeteSummary,
} from "@/content/arbeten";
import type { Category } from "@/sanity/categories";
import { ArbeteGrid } from "./ArbeteGrid";
import styles from "./ArbeteList.module.scss";

type Props = {
  heading: string;
  lead: string;
  arbeten: ArbeteSummary[];
  /** Vald kategori. Utelämnad visas alla. */
  category?: Category;
};

// Varje filterval är en egen sida, så att det fungerar utan JavaScript och går att hitta via Google.
export function ArbeteList({ heading, lead, arbeten, category }: Props) {
  const filters = [
    { label: "Alla", href: "/arbeten", active: !category },
    ...usedCategories(arbeten).map((value) => ({
      label: categoryTitle(value),
      href: categoryHref(value),
      active: value === category,
    })),
  ];

  return (
    <main id="innehall" className={styles.page}>
      <h1>{heading}</h1>
      <p className={styles.lead}>{lead}</p>
      <nav aria-label="Filtrera arbeten">
        <ul className={styles.filters}>
          {filters.map(({ label, href, active }) => (
            <li key={href}>
              <Link href={href} scroll={false} aria-current={active ? "page" : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ArbeteGrid
        arbeten={category ? arbeten.filter((item) => item.category === category) : arbeten}
        heading="h2"
        eager
      >
        <li className={styles.pane}>
          <h2>Vad vill du ha gjort?</h2>
          <p>Skicka en bild och ungefärliga mått, så kan vi räkna på ditt jobb.</p>
          <Link href="/#kontakt">Begär offert</Link>
        </li>
      </ArbeteGrid>
    </main>
  );
}
