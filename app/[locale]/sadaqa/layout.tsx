import type { Metadata } from "next";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getI18n } from "@/lib/i18n/server";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: "/sadaqa",
    title: "Sadaqa à La Mecque",
    description: "Offrez une sadaqa à La Mecque, pour vous ou pour un proche : packs d'eau, dépôt de Coran à la Mosquée Sacrée, sacrifice de mouton, Sadaqa Jariya et Omra Badal.",
    keywords: [
      "Sadaqa",
      "aumône",
      "Omra Badal",
      "sacrifice mouton",
      "Sadaqa Jariya",
      "charité musulmane",
      "actes de bienfaisance",
      "dépôt Coran Mosquée Sacrée",
    ],
  });
}

export default function SadaqaLayout({ children }: Props) {
  return children;
}
