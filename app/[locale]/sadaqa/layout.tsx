import type { Metadata } from "next";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getI18n } from "@/lib/i18n/server";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: "/sadaqa",
    title: "Sadaqa - Aumônes et Actes de Charité",
    description: "Participez à des actes de charité (Sadaqa) pour votre Omra : Omra Badal, sacrifice de mouton, Sadaqa Jariya et dépôt de Coran à la Mosquée Sacrée. Faites une bonne action pendant votre pèlerinage.",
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
