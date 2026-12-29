import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getSettings, siteName } from "@/content/settings";
import "./globals.scss";

export const metadata: Metadata = {
  title: siteName,
  // Annars gör iPhone om organisationsnumret till en telefonlänk och postadressen till en kartlänk.
  formatDetection: { telephone: false, address: false },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <>
      <Header settings={settings} />
      {children}
      <Footer settings={settings} />
    </>
  );
}
