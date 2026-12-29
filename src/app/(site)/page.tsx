import { Business } from "@/components/home/Business";
import { Contact } from "@/components/home/Contact";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { Work } from "@/components/home/Work";
import { getFeaturedArbeten } from "@/content/arbeten";
import { home } from "@/content/home";
import { getSettings } from "@/content/settings";

export default async function HomePage() {
  const [settings, arbeten] = await Promise.all([getSettings(), getFeaturedArbeten()]);

  return (
    <main id="innehall">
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
