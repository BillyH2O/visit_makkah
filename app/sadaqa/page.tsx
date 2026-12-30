import { notFound } from "next/navigation";
import { connection } from "next/server";
import SadaqaView from "@/components/features/sadaqa/SadaqaView";
import { FEATURED_SADAQA } from "@/data/features/sadaqa/content";
import { getCatalog } from "@/server/services/catalog";

export default async function SadaqaPage() {
  await connection();
  const products = (await getCatalog()).products.filter((p) => p.categoryCode === "SADAQA");
  const product = products.find((p) => p.slug === FEATURED_SADAQA) ?? products[0];
  if (!product) notFound();
  return <SadaqaView product={product} others={products.filter((p) => p.id !== product.id)} />;
}
