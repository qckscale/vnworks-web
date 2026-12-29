import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteSettings } from "@/content/home";
import "./globals.scss";

export const metadata: Metadata = {
  title: siteSettings.seo.title,
  description: siteSettings.seo.description,
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header settings={siteSettings} />
      {children}
      <Footer settings={siteSettings} />
    </>
  );
}
