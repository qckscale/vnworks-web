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

const card = /* groq */ `
  _id, title, "slug": slug.current, category, area, excerpt,
  "cover": images[0]{${image}}
`;

const arbetenQuery = defineQuery(
  `*[_type == "arbete" && defined(slug.current)] | order(publishedAt desc){${card}}`,
);

const featuredQuery = defineQuery(
  `*[_type == "arbete" && featured == true && defined(slug.current)] | order(publishedAt desc)[0...6]{${card}}`,
);

const arbeteQuery = defineQuery(`*[_type == "arbete" && slug.current == $slug][0]{
  _id, title, "slug": slug.current, category, area, excerpt, body, publishedAt,
  "updatedAt": _updatedAt, seo,
  images[]{${image}}
}`);

const settingsQuery = defineQuery(
  `*[_id == "siteSettings"][0]{phone, email, orgNumber, area, faq[]{_key, question, answer}, seo}`,
);

export const getArbeten = () => client.fetch<ArbeteCard[]>(arbetenQuery, {}, options);

export const getFeaturedArbeten = () => client.fetch<ArbeteCard[]>(featuredQuery, {}, options);

export const getArbete = (slug: string) =>
  client.fetch<Arbete | null>(arbeteQuery, { slug }, options);

export const getSiteSettings = () => client.fetch<SiteSettings | null>(settingsQuery, {}, options);
