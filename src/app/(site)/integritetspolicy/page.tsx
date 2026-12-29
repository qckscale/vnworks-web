import type { Metadata } from "next";
import { company } from "@/content/company";
import { getSettings, siteName } from "@/content/settings";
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
      <p>Vi använder inga kakor för statistik eller annonser.</p>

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
        <li>Google, som har hand om vår e-post</li>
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

      <p className={styles.updated}>Uppdaterad den 29 december 2026.</p>
    </main>
  );
}
