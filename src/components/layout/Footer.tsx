import Image from "next/image";
import Link from "next/link";
import { ConsentSettings } from "@/components/consent/ConsentSettings";
import { company } from "@/content/company";
import { siteName, type SiteSettings } from "@/content/settings";
import { isAdsEnabled } from "@/lib/ads";
import { navigation } from "./navigation";
import styles from "./Footer.module.scss";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Image
          className={styles.logo}
          src="/logo/wordmark-vit.png"
          alt={siteName}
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
            <li>
              <Link href="/integritetspolicy">Integritetspolicy</Link>
            </li>
            {isAdsEnabled && (
              <li>
                <ConsentSettings />
              </li>
            )}
          </ul>
        </nav>
        <address className={styles.address}>
          <a href={settings.phone.href}>{settings.phone.display}</a>
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
          {settings.area && <span>{settings.area}</span>}
          <span>
            {company.legalName}, org.nr {company.orgNumber}
          </span>
        </address>
      </div>
    </footer>
  );
}
