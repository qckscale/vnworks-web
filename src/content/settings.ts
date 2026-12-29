// Telefon, e-post, område, vanliga frågor och SEO redigeras under Inställningar i /studio.
import { getSiteSettings } from "@/sanity/queries";

export const siteName = "VNWorks";

export type FaqItem = { question: string; answer: string };

export type Phone = { display: string; href: string };

export type SiteSettings = {
  phone: Phone;
  email: string;
  area?: string;
  orgNumber?: string;
  faq: FaqItem[];
  seo: { title: string; description?: string };
};

/** Saknas dokumentet kastas ett fel: hellre ett stoppat bygge än en sida utan kontaktuppgifter. */
export async function getSettings(): Promise<SiteSettings> {
  const settings = await getSiteSettings();
  if (!settings) throw new Error("Inställningar saknas i Sanity. Publicera dem i /studio.");

  return {
    phone: { display: settings.phone, href: toTel(settings.phone) },
    email: settings.email,
    area: settings.area ?? undefined,
    orgNumber: settings.orgNumber ?? undefined,
    faq: settings.faq ?? [],
    seo: {
      title: settings.seo?.title || siteName,
      description: settings.seo?.description || undefined,
    },
  };
}

/** "070-123 45 67" blir "tel:+46701234567". */
function toTel(phone: string) {
  const number = phone
    .replace(/\(0\)/, "")
    .replace(/[^\d+]/g, "")
    .replace(/^00/, "+")
    .replace(/^0/, "+46");
  return `tel:${number}`;
}
