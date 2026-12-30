import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import SadaqaView from "@/components/features/sadaqa/SadaqaView";
import { FEATURED_SADAQA } from "@/data/features/sadaqa/content";
import { getCatalog } from "@/server/services/catalog";

type Props = { params: Promise<{ slug: string }> };

const getSadaqas = async () => (await getCatalog()).products.filter((p) => p.categoryCode === "SADAQA");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = (await getSadaqas()).find((p) => p.slug === slug);
  if (!product) return {};
  const title = `${product.detailTitle || product.name} - Sadaqa | VisitMakkah`;
  const description = product.description || undefined;
  const url = `${(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, "")}/sadaqa/${slug}`;
  return { title, description, openGraph: { title, description, url }, twitter: { title, description }, alternates: { canonical: url } };
}

export default async function SadaqaProductPage({ params }: Props) {
  const { slug } = await params;
  // L'eau est déjà la page /sadaqa
  if (slug === FEATURED_SADAQA) redirect("/sadaqa");
  const products = await getSadaqas();
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  return <SadaqaView product={product} others={products.filter((p) => p.id !== product.id)} />;
}
