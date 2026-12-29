import type { PortableTextBlock } from "next-sanity";
import type { Category } from "./categories";

export type ArbeteImage = {
  _key: string;
  asset: { _ref: string };
  alt: string;
  width: number;
  height: number;
  lqip: string | null;
  hotspot: { x: number; y: number; width: number; height: number } | null;
  crop: { top: number; bottom: number; left: number; right: number } | null;
};

export type Seo = { title?: string | null; description?: string | null };

export type ArbeteCard = {
  _id: string;
  title: string;
  slug: string;
  category: Category;
  area: string | null;
  excerpt: string;
  featured: boolean | null;
  updatedAt: string;
  cover: ArbeteImage;
};

export type Arbete = Omit<ArbeteCard, "cover" | "featured" | "updatedAt"> & {
  images: ArbeteImage[];
  body: PortableTextBlock[] | null;
  publishedAt: string | null;
  updatedAt: string;
  seo: Seo | null;
};

export type SiteSettings = {
  phone: string;
  email: string;
  orgNumber: string | null;
  area: string | null;
  faq: { _key: string; question: string; answer: string }[] | null;
  seo: Seo | null;
};
