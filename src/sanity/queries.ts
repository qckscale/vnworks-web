import { defineQuery } from "next-sanity";
import { client } from "./client";
import type { Arbete, ArbeteCard, SiteSettings } from "./types";

// Ändringar i Sanity syns på sidan inom en minut.
const options = { next: { revalidate: 60 } };

const image = /* groq */ `
  _key, asset, alt, hotspot, crop,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "lqip": asset->metadata.lqip
`;

// Ett arbete utan bild går inte att visa, varken i listan eller på sin egen sida.
const published = /* groq */ `_type == "arbete" && defined(slug.current) && count(images[defined(asset)]) > 0`;

const card = /* groq */ `
  _id, title, "slug": slug.current, category, area, excerpt, featured,
  "updatedAt": _updatedAt,
  "cover": images[defined(asset)][0]{${image}}
`;

const arbetenQuery = defineQuery(
  `*[${published}] | order(publishedAt desc){${card}}`,
);

const arbeteQuery = defineQuery(`*[${published} && slug.current == $slug][0]{
  _id, title, "slug": slug.current, category, area, excerpt, body, publishedAt,
  "updatedAt": _updatedAt, seo,
  "images": images[defined(asset)]{${image}}
}`);

const settingsQuery = defineQuery(
  `*[_id == "siteSettings"][0]{phone, email, orgNumber, area, faq[]{_key, question, answer}, seo}`,
);

export const getArbeten = () => client.fetch<ArbeteCard[]>(arbetenQuery, {}, options);

export const getArbete = (slug: string) =>
  client.fetch<Arbete | null>(arbeteQuery, { slug }, options);

export const getSiteSettings = () => client.fetch<SiteSettings | null>(settingsQuery, {}, options);
