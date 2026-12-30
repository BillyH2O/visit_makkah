import { notFound } from "next/navigation";
import SadaqaView from "@/components/features/sadaqa/SadaqaView";
import { FEATURED_SADAQA } from "@/data/features/sadaqa/content";
import { getProductsByCategory } from "@/server/services/products";

// Prix et sadaqas lus en base à chaque visite
export const dynamic = "force-dynamic";

export default async function SadaqaPage() {
  const products = await getProductsByCategory("SADAQA");
  const product = products.find((p) => p.slug === FEATURED_SADAQA) ?? products[0];
  if (!product) notFound();
  return <SadaqaView product={product} others={products.filter((p) => p.id !== product.id)} />;
}
