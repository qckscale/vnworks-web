// Innehåll för startsidan. `SiteSettings` följer Sanity-modellen i docs/PLAN.md, så att
// värdena kan bytas mot GROQ-svar utan att komponenterna ändras.
// Arbetena ligger i arbeten.ts.

export type FaqItem = { question: string; answer: string };

export type Phone = { display: string; href: string };

export type SiteSettings = {
  name: string;
  phone: Phone;
  email: string;
  area: string;
  faq: FaqItem[];
  seo: { title: string; description: string };
};

export type ServiceShape = "dusch" | "glasvagg" | "spegel" | "bastu";

export const siteSettings: SiteSettings = {
  name: "VNWorks",
  phone: { display: "070-965 94 94", href: "tel:+46709659494" },
  email: "info@vnworks.se",
  area: "Stockholm med omnejd",
  seo: {
    title: "Glasmästare i Stockholm | Duschväggar & glas efter mått",
    description:
      "Måttbeställda duschväggar, glasväggar och speglar i Stockholm. Vi mäter, beställer glaset och monterar. Se våra arbeten och begär offert.",
  },
  faq: [
    {
      question: "Vad kostar en måttbeställd duschvägg?",
      answer:
        "Det beror på glasets storlek och form, vilka beslag du väljer och hur det ska monteras. Skicka en bild och ungefärliga mått, så kan vi räkna på just ditt jobb.",
    },
    {
      question: "Hur lång är leveranstiden?",
      answer:
        "Glaset beställs efter dina mått, så det kan inte monteras samma dag som vi mäter. Fråga oss om aktuell leveranstid när du begär offert.",
    },
    {
      question: "Går det att sätta glas mot snedtak och sneda väggar?",
      answer:
        "Ja. Vi mäter på plats, och glaset beställs i den form som väggen, taket eller golvet kräver. Duschväggen under Så går det till är ett exempel.",
    },
    {
      question: "Kan jag få ROT-avdrag?",
      answer:
        "ROT-avdrag kan gälla arbetskostnaden. Vi hjälper dig att se vad som gäller ditt jobb.",
    },
    {
      question: "Kan jag skicka egna mått?",
      answer:
        "Ja, ungefärliga mått räcker för att börja prata om jobbet. Innan glaset beställs mäter vi själva på plats.",
    },
    {
      question: "Var arbetar ni?",
      answer: "I Stockholm med omnejd. Hör av dig om du är osäker på om vi kommer till dig.",
    },
  ],
};

export const home = {
  hero: {
    title: "Glasmästare i Stockholm för duschväggar, glasväggar och speglar efter mått",
    lead: "Vi mäter hemma hos dig, beställer glaset och monterar det. Även när taket lutar eller berget går rakt in i rummet.",
    image: {
      src: "/images/bastu-stenhall.jpg",
      width: 1700,
      height: 2176,
      alt: "Bastu med tonat glasparti och glasdörr. Glasets nederkant är skuren efter en stenhäll som går in i rummet.",
    },
    caption: "Bastuglas skuret efter stenhällen.",
  },
  services: {
    title: "Glas efter mått till hem och kontor",
    items: [
      {
        shape: "dusch",
        title: "Duschväggar",
        text: "Måttbeställda duschväggar med eller utan dörr. Mot snedtak, på halvvägg eller i hörn.",
      },
      {
        shape: "glasvagg",
        title: "Glasväggar och glaspartier",
        text: "Glasväggar inomhus med dörr, ram eller spröjs. Mellan rum, under trappan eller på kontoret.",
      },
      {
        shape: "spegel",
        title: "Speglar",
        text: "Speglar efter mått till badrum, hall och vardagsrum. Raka eller med välvd överkant.",
      },
      {
        shape: "bastu",
        title: "Bastuglas och specialmått",
        text: "Glasväggar och dörrar till bastu, hyllor i nischer och rutor som måste följa rummets form.",
      },
    ] satisfies { shape: ServiceShape; title: string; text: string }[],
  },
  work: {
    title: "Arbeten",
    lead: "Ett urval av glas som vi har mätt, beställt och monterat.",
  },
  process: {
    title: "Så går det till",
    lead: "Exemplet är en dusch under snedtak, där glasets överkant följer taket.",
    steps: [
      {
        title: "Vi mäter",
        text: "Vi kommer till dig och mäter på plats. Tak, väggar och golv är sällan helt raka, och glaset ska passa mot allihop.",
      },
      {
        title: "Du får offert och vi beställer",
        text: "När du har sagt ja till offerten beställer vi glas och beslag efter måtten.",
      },
      {
        title: "Vi monterar",
        text: "När glaset har kommit åker vi ut igen och sätter det på plats.",
      },
    ],
    image: {
      src: "/images/dusch-snedtak.jpg",
      width: 1300,
      height: 1930,
      alt: "Färdig duschvägg i klarglas där överkanten är snedskuren längs ett kaklat snedtak.",
    },
  },
  business: {
    title: "För företag och byggare",
    paragraphs: [
      "Vi monterar glaspartier med dörrar på kontor, skärmar i entréer och glas i ombyggnader.",
      "Har du en ritning eller planlösning? Mejla den, så återkommer vi med frågor och offert. Vi mäter på plats innan glaset beställs.",
    ],
    images: [
      {
        src: "/images/glasparti-kontor.jpg",
        width: 1900,
        height: 1450,
        alt: "Kontor med svart dörrparti och en spröjsad glasvägg i tolv rutor mot ett mötesrum.",
      },
      {
        src: "/images/glasskarm-massing.jpg",
        width: 1100,
        height: 2548,
        alt: "Rumshög glasskärm i mässingsfärgad ram vid en entré med terrazzogolv.",
      },
    ],
  },
  contact: {
    title: "Berätta vad du vill ha gjort",
    lead: "Fyll i formuläret för att begära offert, eller ring om du vill prata igenom det först.",
    checklistTitle: "Det här hjälper oss att räkna",
    checklist: ["Ungefärlig bredd och höjd", "Var i Stockholmsområdet jobbet ska göras"],
    /** Följs av e-postadressen. Bilder kan inte bifogas i formuläret. */
    attachments: "Ett par bilder på platsen där glaset ska sitta, och ritning om du har en. Mejla dem till",
    form: {
      privacy: "Vi använder uppgifterna för att svara på din förfrågan.",
      sentTitle: "Tack, din förfrågan är skickad",
    },
  },
};

export type HomeContent = typeof home;
