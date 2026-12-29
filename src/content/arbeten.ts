// Datalagret för arbeten. Startsidan, /arbeten och /arbeten/[slug] hämtar allt från Sanity härifrån.
//
// Misslyckas hämtningen kastas felet vidare: då stoppas bygget, och en redan publicerad
// sida ligger kvar i sin senaste version.
import type { Metadata } from "next";
import type { PortableTextBlock } from "next-sanity";
import { categories, type Category } from "@/sanity/categories";
import { urlFor } from "@/sanity/image";
import { getArbete as fetchArbete, getArbeten as fetchArbeten } from "@/sanity/queries";
import type { ArbeteImage as SanityImage } from "@/sanity/types";
import { siteName } from "./settings";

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
  updatedAt: string;
};

export type Arbete = Omit<ArbeteSummary, "cover" | "featured" | "updatedAt"> & {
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
      siteName: siteName,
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
  return cards.map((card) => ({
    title: card.title,
    slug: card.slug,
    category: card.category,
    area: card.area ?? undefined,
    excerpt: card.excerpt,
    cover: toImage(card.cover),
    featured: card.featured ?? false,
    updatedAt: card.updatedAt,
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
  if (!arbete) return null;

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
  title: seo?.title || `${title} | ${siteName}`,
  description: seo?.description || excerpt,
});
