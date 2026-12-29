import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ArbeteDetail } from "@/components/arbeten/ArbeteDetail";
import {
  categoryHref,
  categoryTitle,
  getArbete,
  getArbeten,
  getSimilar,
} from "@/content/arbeten";
import { getSettings, siteName } from "@/content/settings";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getArbeten()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const arbete = await getArbete(slug);
  if (!arbete) notFound();

  const { title, description } = arbete.seo;
  const url = `/arbeten/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "sv_SE",
      siteName: siteName,
      title: arbete.title,
      description,
      url,
      images: [arbete.shareImage],
      publishedTime: arbete.publishedAt,
    },
  };
}

export default async function ArbetePage({ params }: Props) {
  const { slug } = await params;
  const [arbete, arbeten, settings] = await Promise.all([
    getArbete(slug),
    getArbeten(),
    getSettings(),
  ]);
  if (!arbete) notFound();

  const crumbs = [
    { name: "Arbeten", path: "/arbeten" },
    { name: categoryTitle(arbete.category), path: categoryHref(arbete.category) },
    { name: arbete.title, path: `/arbeten/${slug}` },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(({ name, path }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: `${siteUrl}${path}`,
          })),
        }}
      />
      <ArbeteDetail
        arbete={arbete}
        similar={getSimilar(arbeten, slug)}
        phone={settings.phone}
      />
    </>
  );
}
