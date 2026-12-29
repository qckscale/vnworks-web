// Datalagret för arbeten. Startsidan, /arbeten och /arbeten/[slug] hämtar allt härifrån.
//
// Finns det arbeten i Sanity visas bara de. Är datasetet tomt visas de lokala arbetena
// längre ned. Misslyckas hämtningen kastas felet vidare: då stoppas bygget, och en redan
// publicerad sida ligger kvar i sin senaste version.
import type { Metadata } from "next";
import type { PortableTextBlock } from "next-sanity";
import { categories, type Category } from "@/sanity/categories";
import { urlFor } from "@/sanity/image";
import { getArbete as fetchArbete, getArbeten as fetchArbeten } from "@/sanity/queries";
import type { ArbeteImage as SanityImage } from "@/sanity/types";
import { siteSettings } from "./home";

export type ArbeteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Suddig förhandsbild som data-URL. */
  blur?: string;
  /** object-position när bilden beskärs, från hotspot i Sanity. */
  position?: string;
};

/** Det som behövs för ett kort i listan. */
export type ArbeteSummary = {
  title: string;
  slug: string;
  category: Category;
  /** T.ex. Södermalm. */
  area?: string;
  excerpt: string;
  cover: ArbeteImage;
  /** Visas på startsidan. */
  featured: boolean;
};

export type Arbete = Omit<ArbeteSummary, "cover" | "featured"> & {
  /** Första bilden är omslag. */
  images: ArbeteImage[];
  body: PortableTextBlock[];
  publishedAt?: string;
  /** Bild för delning i sociala medier. */
  shareImage: { url: string; width: number; height: number; alt: string };
  seo: { title: string; description: string };
};

// --- Kategorier ---

type CategoryPage = { heading: string; lead: string; seoTitle: string };

export const categoryPages: Record<Category, CategoryPage> = {
  dusch: {
    heading: "Duschväggar efter mått",
    lead: "Måttbeställda duschväggar mot snedtak, på halvvägg och i hörn.",
    seoTitle: "Måttbeställda duschväggar i Stockholm",
  },
  glasvagg: {
    heading: "Glasväggar och glaspartier",
    lead: "Glasväggar inomhus med dörr, ram eller spröjs, i hem och på kontor.",
    seoTitle: "Glasväggar och glaspartier inomhus i Stockholm",
  },
  spegel: {
    heading: "Speglar efter mått",
    lead: "Måttbeställda speglar, raka eller med välvd överkant.",
    seoTitle: "Måttbeställda speglar i Stockholm",
  },
  bastu: {
    heading: "Bastuglas efter mått",
    lead: "Måttbeställda glasväggar och glasdörrar till bastu.",
    seoTitle: "Måttbeställd glasvägg till bastu i Stockholm",
  },
  ovrigt: {
    heading: "Fler glasarbeten",
    lead: "Uterum, glashyllor och annat glas efter mått.",
    seoTitle: "Fler glasarbeten i Stockholm",
  },
};

export const categoryTitle = (category: Category) =>
  categories.find(({ value }) => value === category)?.title ?? categoryPages[category].heading;

export const categoryHref = (category: Category) => `/arbeten/kategori/${category}`;

/** Kategorier som har minst ett arbete, i samma ordning som i Sanity. */
export const usedCategories = (arbeten: ArbeteSummary[]) =>
  categories
    .map(({ value }) => value)
    .filter((value) => arbeten.some((arbete) => arbete.category === value));

/** Metadata för /arbeten och kategorisidorna. Det nyaste arbetet blir delningsbild. */
export function listMetadata({
  title,
  description,
  path,
  arbeten,
}: {
  title: string;
  description: string;
  path: string;
  arbeten: ArbeteSummary[];
}): Metadata {
  const images = arbeten.slice(0, 1).map(({ cover: { src, width, height, alt } }) => ({
    url: src,
    width,
    height,
    alt,
  }));
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "sv_SE",
      siteName: siteSettings.name,
      title,
      description,
      url: path,
      images,
    },
  };
}

// --- Hämtning ---

/** Alla arbeten, nyast först. */
export async function getArbeten(): Promise<ArbeteSummary[]> {
  const cards = await fetchArbeten();
  if (cards.length === 0) return localArbeten.map(toSummary);

  return cards.map((card) => ({
    title: card.title,
    slug: card.slug,
    category: card.category,
    area: card.area ?? undefined,
    excerpt: card.excerpt,
    cover: toImage(card.cover),
    featured: card.featured ?? false,
  }));
}

/** Högst sex arbeten till startsidan. Är inget markerat i Sanity visas de nyaste. */
export async function getFeaturedArbeten(): Promise<ArbeteSummary[]> {
  const arbeten = await getArbeten();
  const featured = arbeten.filter((arbete) => arbete.featured);
  return (featured.length > 0 ? featured : arbeten).slice(0, 6);
}

export async function getArbete(slug: string): Promise<Arbete | null> {
  const arbete = await fetchArbete(slug);
  if (arbete) {
    const [cover] = arbete.images;
    return {
      title: arbete.title,
      slug: arbete.slug,
      category: arbete.category,
      area: arbete.area ?? undefined,
      excerpt: arbete.excerpt,
      images: arbete.images.map(toImage),
      body: arbete.body ?? [],
      publishedAt: arbete.publishedAt ?? undefined,
      shareImage: {
        url: urlFor(cover).width(1200).height(630).url(),
        width: 1200,
        height: 630,
        alt: cover.alt,
      },
      seo: toSeo(arbete, arbete.seo),
    };
  }

  // Lokala arbeten får bara svara när Sanity är tomt, annars lever borttagna sidor kvar.
  const local = localArbeten.find((item) => item.slug === slug);
  if (!local || (await fetchArbeten()).length > 0) return null;

  const [cover] = local.images;
  return {
    ...local,
    body: local.body.map(toBlock),
    shareImage: { url: cover.src, width: cover.width, height: cover.height, alt: cover.alt },
    seo: toSeo(local),
  };
}

/** Andra arbeten att visa under ett arbete: samma kategori först, sedan de som följer i listan. */
export function getSimilar(arbeten: ArbeteSummary[], slug: string): ArbeteSummary[] {
  const index = arbeten.findIndex((arbete) => arbete.slug === slug);
  const others = [...arbeten.slice(index + 1), ...arbeten.slice(0, Math.max(index, 0))];
  const category = arbeten[index]?.category;
  const sorted = [
    ...others.filter((arbete) => arbete.category === category),
    ...others.filter((arbete) => arbete.category !== category),
  ];

  // Fyller en rad i rutnätet: fyra platser, där liggande bilder tar två.
  let free = 4;
  return sorted.filter((arbete) => {
    const span = isWide(arbete.cover) ? 2 : 1;
    if (span > free) return false;
    free -= span;
    return true;
  });
}

export const isWide = (image: ArbeteImage) => image.width > image.height;

// --- Omvandling ---

const MAX_WIDTH = 2400;

function toImage(image: SanityImage): ArbeteImage {
  const crop = image.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };
  const croppedWidth = image.width * (1 - crop.left - crop.right);
  const croppedHeight = image.height * (1 - crop.top - crop.bottom);
  const width = Math.min(MAX_WIDTH, Math.round(croppedWidth));

  return {
    // urlFor klipper bort det som är beskuret i Sanity.
    src: urlFor(image).width(width).url(),
    width,
    height: Math.round((width * croppedHeight) / croppedWidth),
    alt: image.alt,
    blur: image.lqip ?? undefined,
    position: image.hotspot
      ? `${percent((image.hotspot.x - crop.left) / (1 - crop.left - crop.right))} ${percent(
          (image.hotspot.y - crop.top) / (1 - crop.top - crop.bottom),
        )}`
      : undefined,
  };
}

const percent = (share: number) => `${Math.round(Math.min(1, Math.max(0, share)) * 100)}%`;

const toSeo = (
  { title, excerpt }: { title: string; excerpt: string },
  seo?: { title?: string | null; description?: string | null } | null,
) => ({
  title: seo?.title || `${title} | ${siteSettings.name}`,
  description: seo?.description || excerpt,
});

const toBlock = (text: string, index: number): PortableTextBlock => ({
  _type: "block",
  _key: `stycke-${index}`,
  style: "normal",
  markDefs: [],
  children: [{ _type: "span", _key: "text", text, marks: [] }],
});

const toSummary = ({ images, ...arbete }: LocalArbete): ArbeteSummary => ({
  title: arbete.title,
  slug: arbete.slug,
  category: arbete.category,
  excerpt: arbete.excerpt,
  cover: images[0],
  featured: arbete.featured,
});

// --- Lokala arbeten ---

type LocalArbete = Pick<ArbeteSummary, "title" | "slug" | "category" | "excerpt" | "featured"> & {
  images: [ArbeteImage, ...ArbeteImage[]];
  /** Ett stycke per rad. */
  body: string[];
};

// Titlar och texter beskriver det som syns i bilderna och ska bekräftas av kunden.
// Datum saknas, så ordningen här är ordningen på sidan.
const localArbeten: LocalArbete[] = [
  {
    title: "Glasat uterum med svart stomme",
    slug: "glasat-uterum-svart-stomme",
    category: "ovrigt",
    excerpt: "Väggar, tak och dörr i glas mot husets putsade fasad.",
    body: [
      "Den svarta stommen delar in glaset i höga, smala rutor. Den står på en låg, vitmålad mur och möter husets fasad på två sidor.",
      "Från trädgården går man in genom en glasdörr i fronten. Husets egen pardörr och det välvda fönstret syns genom glaset.",
    ],
    images: [
      {
        src: "/images/uterum-svart-stomme.jpg",
        width: 1488,
        height: 991,
        alt: "Vitputsad villa med ett glasat uterum i svart stomme bredvid entrén.",
      },
    ],
    featured: true,
  },
  {
    title: "Duschglas på halvvägg",
    slug: "duschglas-halvvagg",
    category: "dusch",
    excerpt: "Glaset står på en kaklad halvvägg. Spegeln går hela vägen fram till duschen.",
    body: [
      "Halvväggen är klädd i samma mörka plattor som resten av badrummet. Ovanpå den står en ruta i klarglas som skärmar av duschen.",
      "Spegeln är delad i flera fält och följer väggen från handfatet till duschglaset, så att spegel och glas möts i hörnet.",
    ],
    images: [
      {
        src: "/images/dusch-morkt-badrum.jpg",
        width: 1200,
        height: 1599,
        alt: "Badrum i mörk sten med spegel längs väggen och ett duschglas ovanpå en halvvägg.",
      },
    ],
    featured: true,
  },
  {
    title: "Spegel med välvd överkant",
    slug: "spegel-valvd-overkant",
    category: "spegel",
    excerpt: "Stor väggspegel i en våning med stuckatur och mönsterlagd parkett.",
    body: [
      "Spegeln är rak i sidorna och nertill, och överkanten är skuren i en båge. Den börjar precis ovanför väggens list.",
      "En måttbeställd spegel behöver inte vara rektangulär. Här speglas matplatsen, fönstren och takets stuckatur från andra sidan rummet.",
    ],
    images: [
      {
        src: "/images/spegel-valvd.jpg",
        width: 1300,
        height: 1734,
        alt: "Stor spegel med välvd överkant på en vit vägg. Matplats och fönster speglas i glaset.",
      },
    ],
    featured: true,
  },
  {
    title: "Duschhörna i klarglas",
    slug: "duschhorna-klarglas",
    category: "dusch",
    excerpt: "Glaset går ned till golvet på ena sidan och står på en halvvägg på den andra.",
    body: [
      "Två glassidor möts i ett hörn utan ram. Den ena sidan har en dörr med en liten rund knopp.",
      "Den andra sidan är skuren runt halvväggen och går ned till golvet framför den. På andra sidan halvväggen står tvättstället, med en spegel som slutar mot duschglaset.",
    ],
    images: [
      {
        src: "/images/dusch-halvvagg.jpg",
        width: 1197,
        height: 1594,
        alt: "Ljust badrum med duschhörna i klarglas intill ett tvättställ med marmorskiva.",
      },
    ],
    featured: true,
  },
  {
    title: "Glashyllor i nisch",
    slug: "glashyllor-nisch",
    category: "ovrigt",
    excerpt: "Två hyllor i glas, anpassade till en kaklad nisch.",
    body: [
      "Hyllorna fyller nischen från vägg till vägg och ända in till bakväggen. Inga konsoler syns.",
      "Glaset är klart, men framkanten är tydligt grön. Ljuset uppifrån går genom båda hyllorna och ned längs kaklet.",
    ],
    images: [
      {
        src: "/images/glashyllor-nisch.jpg",
        width: 1200,
        height: 1599,
        alt: "Två glashyllor med grön kant i en nisch med ljust kakel.",
      },
    ],
    featured: true,
  },
  {
    title: "Glasparti med dörr under trappa",
    slug: "glasparti-under-trappa",
    category: "glasvagg",
    excerpt: "Svart ram och klarglas. Rutan till höger är skuren efter trappans lutning.",
    body: [
      "Partiet består av tre glas: en smal sidoruta, en dörr i mitten och en ruta som smalnar av längs trappan. Alla sitter i samma svarta ram.",
      "Så kan en glasvägg inomhus med dörr se ut när öppningen inte är rak. Utrymmet under trappan blir avskilt men syns fortfarande från rummet.",
    ],
    images: [
      {
        src: "/images/glasparti-trappa.jpg",
        width: 1800,
        height: 1201,
        alt: "Glasparti med svart ram och dörr under en trappa. Ena rutan är snedskuren längs trappan.",
      },
    ],
    featured: true,
  },
  {
    title: "Spröjsad glasvägg och dörrpartier på kontor",
    slug: "sprojsad-glasvagg-kontor",
    category: "glasvagg",
    excerpt: "En glasvägg med tolv rutor och svarta dörrpartier på ett kontor.",
    body: [
      "Den spröjsade glasväggen är indelad i tolv rutor med svarta profiler, i samma stil som en industrivägg. Den sitter ihop med ett svart dörrparti.",
      "Två mindre rum har varsin svart dörr med stor glasruta och ett smalt, spröjsat sidoglas. Genom glaset syns det från kontoret om rummen är lediga.",
    ],
    images: [
      {
        src: "/images/glasparti-kontor.jpg",
        width: 1900,
        height: 1450,
        alt: "Kontor med svart dörrparti och en spröjsad glasvägg i tolv rutor mot ett mötesrum.",
      },
      {
        src: "/images/glasparti-kontor-dorrar.jpg",
        width: 1800,
        height: 1279,
        alt: "Två svarta dörrpartier med glasdörr och smalt sidoglas, bredvid varandra i en ljus vägg.",
      },
    ],
    featured: false,
  },
  {
    title: "Bastuglas skuret efter stenhäll",
    slug: "bastuglas-stenhall",
    category: "bastu",
    excerpt: "Tonat glasparti med glasdörr, där nederkanten följer en stenhäll.",
    body: [
      "Stenhällen går in i bastun under glaset. Den fasta rutan är därför skuren i en båge som följer stenen, medan dörren bredvid är rak nertill.",
      "Dörren hänger i den fasta rutan på två gångjärn. Glaset är tonat, men bastulavarna och belysningen längs väggen syns tydligt utifrån.",
    ],
    images: [
      {
        src: "/images/bastu-stenhall.jpg",
        width: 1700,
        height: 2176,
        alt: "Bastu med tonat glasparti och glasdörr. Glasets nederkant är skuren efter en stenhäll som går in i rummet.",
      },
    ],
    featured: false,
  },
  {
    title: "Måttbeställd duschvägg under snedtak",
    slug: "duschvagg-snedtak",
    category: "dusch",
    excerpt: "Duschvägg i klarglas där överkanten följer det kaklade snedtaket.",
    body: [
      "Snedtaket går rakt in över duschen. Båda glasen är skurna i takets lutning, och dörren är som högst där taket är rakt.",
      "Dörren hänger på två gångjärn i väggen till höger. Den mindre rutan sitter fast i väggen under den lägsta delen av taket.",
    ],
    images: [
      {
        src: "/images/dusch-snedtak.jpg",
        width: 1300,
        height: 1930,
        alt: "Färdig duschvägg i klarglas där överkanten är snedskuren längs ett kaklat snedtak.",
      },
    ],
    featured: false,
  },
  {
    title: "Glasskärm i mässingsfärgad ram",
    slug: "glasskarm-massingsfargad-ram",
    category: "glasvagg",
    excerpt: "Rumshög skärm i klarglas vid en entré med terrazzogolv.",
    body: [
      "Skärmen går från golv till tak och är en enda hel ruta. En smal, mässingsfärgad ram löper runt glaset.",
      "Den delar av entrén utan att skymma fönstret bakom.",
    ],
    images: [
      {
        src: "/images/glasskarm-massing.jpg",
        width: 1100,
        height: 2548,
        alt: "Rumshög glasskärm i mässingsfärgad ram vid en entré med terrazzogolv.",
      },
    ],
    featured: false,
  },
];
