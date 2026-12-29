import Image from "next/image";
import Link from "next/link";
import type { SiteSettings } from "@/content/settings";
import { MobileMenu } from "./MobileMenu";
import { navigation } from "./navigation";
import styles from "./Header.module.scss";

export function Header({ settings }: { settings: SiteSettings }) {
  return (
    <header className={styles.header}>
      <a href="#innehall" className={styles.skip}>
        Hoppa till innehållet
      </a>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <Image
            src="/logo/wordmark-vit.png"
            alt="VNWorks, till startsidan"
            width={913}
            height={399}
            sizes="140px"
            loading="eager"
          />
        </Link>
        <nav className={styles.nav} aria-label="Huvudmeny">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href={settings.phone.href} className={styles.phone}>
          {settings.phone.display}
        </a>
        <Link href="/#kontakt" className={styles.cta}>
          Begär offert
        </Link>
        <MobileMenu />
      </div>
    </header>
  );
}
