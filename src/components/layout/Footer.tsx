import Image from "next/image";
import Link from "next/link";
import type { SiteSettings } from "@/content/home";
import { navigation } from "./navigation";
import styles from "./Footer.module.scss";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Image
          className={styles.logo}
          src="/logo/wordmark-vit.png"
          alt={settings.name}
          width={913}
          height={399}
          sizes="280px"
        />
        <nav aria-label="Sidfot">
          <ul className={styles.links}>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className={styles.address}>
          <a href={settings.phone.href}>{settings.phone.display}</a>
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
          <span>{settings.area}</span>
        </address>
      </div>
    </footer>
  );
}
