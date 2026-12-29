import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Business } from "@/components/home/Business";
import { Contact } from "@/components/home/Contact";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { Work } from "@/components/home/Work";
import { getFeaturedArbeten } from "@/content/arbeten";
import { company } from "@/content/company";
import { home } from "@/content/home";
import { getSettings, siteName } from "@/content/settings";
import { siteUrl } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSettings();
  return {
    ...seo,
    alternates: { canonical: "/" },
    openGraph: { type: "website", locale: "sv_SE", siteName, url: "/", ...seo },
  };
}

export default async function HomePage() {
  const [settings, arbeten] = await Promise.all([getSettings(), getFeaturedArbeten()]);

  return (
    <main id="innehall">
      <JsonLd
        data={{
          "@type": "HomeAndConstructionBusiness",
          "@id": `${siteUrl}/#foretag`,
          name: siteName,
          legalName: company.legalName,
          url: siteUrl,
          logo: `${siteUrl}/apple-icon.png`,
          image: `${siteUrl}${home.hero.image.src}`,
          description: settings.seo.description,
          telephone: settings.phone.href.replace("tel:", ""),
          email: settings.email,
          areaServed: settings.area,
        }}
      />
      <Hero content={home.hero} phone={settings.phone} />
      <Services content={home.services} />
      {arbeten.length > 0 && <Work content={home.work} arbeten={arbeten} />}
      <Process content={home.process} />
      <Business content={home.business} email={settings.email} />
      <Faq items={settings.faq} />
      <Contact content={home.contact} settings={settings} />
    </main>
  );
}
