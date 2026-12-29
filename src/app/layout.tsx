import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-familjen",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://vnworks.se"),
  // Tas bort vid lansering (fas 4 i docs/PLAN.md).
  robots: { index: false, follow: false },
};

// Delas av webbplatsen och /studio. Sidans stilar, header och footer ligger i (site)/layout.tsx.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={familjen.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
