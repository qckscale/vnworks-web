import type { Metadata } from "next";
import { ConsentSettings } from "@/components/consent/ConsentSettings";
import { company } from "@/content/company";
import { getSettings, siteName } from "@/content/settings";
import { isAdsEnabled } from "@/lib/ads";
import styles from "./page.module.scss";

const title = `Integritetspolicy | ${siteName}`;
const description = `Så behandlar ${company.legalName} dina personuppgifter när du kontaktar oss eller besöker vnworks.se.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/integritetspolicy" },
};

export default async function PrivacyPage() {
  const { email, phone } = await getSettings();
  const mailLink = <a href={`mailto:${email}`}>{email}</a>;

  return (
    <main id="innehall" className={styles.page}>
      <h1>Integritetspolicy</h1>
      <p className={styles.lead}>
        Här står vilka personuppgifter vi behandlar när du kontaktar oss eller besöker sidan, och
        vad du kan begära av oss.
      </p>

      <h2>Vem ansvarar för uppgifterna?</h2>
      <p>
        {company.legalName}, org.nr {company.orgNumber}, är personuppgiftsansvarig. Frågor om dina
        uppgifter skickar du till {mailLink}. Du kan också ringa <a href={phone.href}>{phone.display}</a>{" "}
        eller skriva till {company.postalAddress}.
      </p>

      <h2>När du begär offert</h2>
      <p>
        Vi får ditt namn, telefonnummer eller e-postadress och det du skriver i meddelandet. Mejlar
        du bilder eller ritningar får vi även dem.
      </p>
      <p>
        Vi använder uppgifterna för att svara dig, lämna offert och planera jobbet. Du väljer själv
        vad du skickar, men utan namn och kontaktuppgift kan vi inte svara.
      </p>
      <p>
        Den rättsliga grunden är att du har bett oss om något inför ett avtal, eller att vi ska
        fullfölja avtalet. Kontaktar du oss för ett företag är grunden vårt berättigade intresse av
        att svara.
      </p>

      <h2>När du besöker sidan</h2>
      <p>
        Vår webbleverantör behandlar tekniska uppgifter, till exempel din IP-adress, för att kunna
        visa sidan och skydda den mot missbruk. Grunden är vårt berättigade intresse av en säker och
        fungerande webbplats.
      </p>

      <h2 id="kakor">Kakor</h2>
      {isAdsEnabled ? (
        <>
          <p>
            Vi annonserar på Google och vill veta vilka annonser som leder till en förfrågan. Därför
            frågar vi om vi får använda Googles annonskakor. Inget hämtas från Google Ads och inga
            annonskakor sätts förrän du har sagt ja. Säger du nej fungerar sidan likadant.
          </p>
          <p>Säger du ja händer det här:</p>
          <ul>
            <li>
              Google sparar kakor på vår sida som börjar med <code>_gcl_</code>. De visar om du kom
              från en annons och finns kvar i 90 dagar.
            </li>
            <li>
              Google kan också använda kakor på sina egna domäner, till exempel <code>IDE</code> på
              doubleclick.net. Den finns kvar i högst 13 månader.
            </li>
            <li>
              Google får veta vilken sida du besöker, din IP-adress, uppgifter om din webbläsare och
              att en förfrågan har skickats. Vi skickar inte det du skriver i formuläret.
            </li>
          </ul>
          <p>
            Grunden är ditt samtycke. Du kan ändra dig när du vill, här eller längst ned på sidan. Vi
            tar då bort kakorna på vår sida. Kakor på Googles egna domäner tar du bort i din
            webbläsare. Läs mer om{" "}
            <a href="https://business.safety.google/privacy/">hur Google använder uppgifterna</a>.
          </p>
          <ConsentSettings className={styles.settings} />
          <p>
            Ditt val sparas i din webbläsare i ett år, så att vi inte behöver fråga varje gång.
          </p>
        </>
      ) : (
        <p>Vi använder inga kakor för statistik eller annonser.</p>
      )}

      <h2>Hur länge sparar vi uppgifterna?</h2>
      <ul>
        <li>
          Din förfrågan sparas så länge vi behöver den för att svara, lämna offert och följa upp den.
          Sedan raderar vi den.
        </li>
        <li>
          Blir det ett jobb sparar vi det som behövs för jobbet och för eventuella reklamationer.
          Fakturor och annan bokföring sparas i sju år enligt bokföringslagen.
        </li>
        <li>Tjänsten som skickar formuläret till oss sparar mejlet i 30 dagar.</li>
      </ul>

      <h2>Vilka får del av uppgifterna?</h2>
      <p>Vi säljer inte dina uppgifter. De här företagen hanterar dem för att sidan och mejlen ska fungera:</p>
      <ul>
        <li>Vercel, som driver webbplatsen</li>
        <li>Resend, som skickar formuläret till vår e-post</li>
        <li>
          Google, som har hand om vår e-post
          {isAdsEnabled && " och, om du har sagt ja till kakor, mäter våra annonser"}
        </li>
      </ul>
      <p>
        De är amerikanska företag, så uppgifter kan behandlas i USA. Överföringen skyddas av
        EU-kommissionens beslut om EU–US Data Privacy Framework eller av EU:s standardavtalsklausuler.
      </p>

      <h2>Dina rättigheter</h2>
      <p>
        Du kan begära att få veta vilka uppgifter vi har om dig, få en kopia, få fel rättade eller
        få uppgifter raderade. Du kan också begära att vi begränsar användningen, invända mot den
        eller be att få ut uppgifterna för att flytta dem. Ibland måste vi spara vissa uppgifter
        ändå, till exempel för bokföringen.
      </p>
      <p>
        Mejla {mailLink}, så svarar vi inom en månad. Är du inte nöjd kan du klaga hos{" "}
        <a href="https://www.imy.se/">Integritetsskyddsmyndigheten</a>.
      </p>

      <p className={styles.updated}>Uppdaterad den 30 december 2026.</p>
    </main>
  );
}
