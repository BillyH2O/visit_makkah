import type { Metadata } from "next";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getI18n } from "@/lib/i18n/server";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: "/formules",
    title: "Formules Omra - Packages Complets pour votre Pèlerinage",
    description: "Découvrez nos formules Omra complètes : formules premium et standard. Choisissez le package qui correspond à vos besoins pour votre voyage spirituel à La Mecque.",
    keywords: [
      "formule Omra",
      "package Omra",
      "formule premium Omra",
      "formule standard Omra",
      "voyage Omra complet",
      "forfait Omra",
      "offre Omra",
    ],
  });
}

export default function FormulesLayout({ children }: Props) {
  return children;
}
