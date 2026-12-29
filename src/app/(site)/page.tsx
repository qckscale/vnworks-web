import { Business } from "@/components/home/Business";
import { Contact } from "@/components/home/Contact";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { Work } from "@/components/home/Work";
import { getFeaturedArbeten } from "@/content/arbeten";
import { home, siteSettings } from "@/content/home";

export default async function HomePage() {
  return (
    <main id="innehall">
      <Hero content={home.hero} phone={siteSettings.phone} />
      <Services content={home.services} />
      <Work content={home.work} arbeten={await getFeaturedArbeten()} />
      <Process content={home.process} />
      <Business content={home.business} email={siteSettings.email} />
      <Faq items={siteSettings.faq} />
      <Contact content={home.contact} settings={siteSettings} />
    </main>
  );
}
