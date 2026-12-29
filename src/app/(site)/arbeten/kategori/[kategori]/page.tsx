import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArbeteList } from "@/components/arbeten/ArbeteList";
import {
  categoryHref,
  categoryPages,
  getArbeten,
  listMetadata,
  usedCategories,
} from "@/content/arbeten";

type Props = { params: Promise<{ kategori: string }> };

export async function generateStaticParams() {
  return usedCategories(await getArbeten()).map((kategori) => ({ kategori }));
}

async function load({ params }: Props) {
  const [{ kategori }, arbeten] = await Promise.all([params, getArbeten()]);
  const category = usedCategories(arbeten).find((value) => value === kategori);
  if (!category) notFound();
  return { category, arbeten, page: categoryPages[category] };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { category, arbeten, page } = await load(props);
  return listMetadata({
    title: `${page.seoTitle} | VNWorks`,
    description: `${page.lead} Se arbeten som vi har mätt, beställt och monterat.`,
    path: categoryHref(category),
    arbeten: arbeten.filter((arbete) => arbete.category === category),
  });
}

export default async function CategoryPage(props: Props) {
  const { category, arbeten, page } = await load(props);
  return (
    <ArbeteList heading={page.heading} lead={page.lead} arbeten={arbeten} category={category} />
  );
}
