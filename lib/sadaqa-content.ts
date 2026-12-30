import { sadaqaContent } from "@/data/features/sadaqa/content";
import type { ProductDTO } from "@/types/product";

export type SadaqaContent = {
  label?: string;
  title?: string;
  description?: string;
  unit?: string;
  quantityLabel?: string;
  /** Ce que contient une unité, pour afficher le total (5 cartons = 200 bouteilles) */
  contains?: { count: number; label: string };
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
  imageNote?: string;
  tallImage?: boolean;
  forOthersOnly?: boolean;
  /** Dernière étape de « Comment ça se passe » */
  lastStep: string;
  value?: { hadith: string; source: string; text: string };
};

/** Textes et photo d'une sadaqa ; la photo choisie ici passe avant celle de la base */
export function getSadaqaContent(product: ProductDTO) {
  const content = (sadaqaContent as Record<string, SadaqaContent | undefined>)[product.slug];
  return {
    ...content,
    lastStep: content?.lastStep ?? "Nous nous occupons du reste sur place.",
    title: content?.title ?? (product.detailTitle || product.name),
    image: content?.image ?? (product.imageUrl || "/images/placeholder.png"),
  };
}
