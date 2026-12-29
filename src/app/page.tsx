import Image from "next/image";
import styles from "./page.module.scss";

// Platshållare tills startsidan byggs i fas 2.
export default function HomePage() {
  return (
    <main className={styles.main}>
      <h1>
        <Image src="/logo/wordmark-vit.png" alt="VNWorks" width={913} height={399} priority />
      </h1>
    </main>
  );
}
