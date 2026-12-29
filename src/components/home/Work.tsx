import Link from "next/link";
import { ArbeteGrid } from "@/components/arbeten/ArbeteGrid";
import type { ArbeteSummary } from "@/content/arbeten";
import type { HomeContent } from "@/content/home";
import styles from "./Work.module.scss";

type Props = { content: HomeContent["work"]; arbeten: ArbeteSummary[] };

export function Work({ content, arbeten }: Props) {
  return (
    <section id="arbeten" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2>{content.title}</h2>
          <p>{content.lead}</p>
        </div>
        <ArbeteGrid arbeten={arbeten} />
        <Link href="/arbeten" className={styles.all}>
          Se alla arbeten
        </Link>
      </div>
    </section>
  );
}
