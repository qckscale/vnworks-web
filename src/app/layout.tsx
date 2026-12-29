import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteSettings } from "@/content/home";
import "./globals.scss";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-familjen",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://vnworks.se"),
  title: siteSettings.seo.title,
  description: siteSettings.seo.description,
  // Tas bort vid lansering (fas 4 i docs/PLAN.md).
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={familjen.variable} data-scroll-behavior="smooth">
      <body>
        <Header settings={siteSettings} />
        {children}
        <Footer settings={siteSettings} />
      </body>
    </html>
  );
}
