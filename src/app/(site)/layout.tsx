import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getSettings } from "@/content/settings";
import "./globals.scss";

export async function generateMetadata(): Promise<Metadata> {
  return (await getSettings()).seo;
}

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
