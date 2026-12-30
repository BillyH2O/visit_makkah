import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import SadaqaView from "@/components/features/sadaqa/SadaqaView";
import { FEATURED_SADAQA } from "@/data/features/sadaqa/content";
import type { Locale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getI18n } from "@/lib/i18n/server";
import { getCatalog } from "@/server/services/catalog";

type Props = { params: Promise<{ locale: string; slug: string }> };

const getSadaqas = async (locale: Locale) => (await getCatalog(locale)).products.filter((p) => p.categoryCode === "SADAQA");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const i18n = await getI18n(params);
  const product = (await getSadaqas(i18n.locale)).find((p) => p.slug === slug);
  if (!product) return {};
  return pageMetadata(i18n, {
    path: `/sadaqa/${slug}`,
    title: `${i18n.t(product.detailTitle || product.name)} - ${i18n.t("Sadaqa")} | VisitMakkah`,
    description: product.description || undefined,
  });
}

export default async function SadaqaProductPage({ params }: Props) {
  const { slug } = await params;
  // L'eau est déjà la page /sadaqa
  const { locale, path } = await getI18n(params);
  if (slug === FEATURED_SADAQA) redirect(path("/sadaqa"));
  const products = await getSadaqas(locale);
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  return <SadaqaView product={product} others={products.filter((p) => p.id !== product.id)} />;
}
