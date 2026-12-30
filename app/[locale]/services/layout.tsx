import type { Metadata } from "next";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getI18n } from "@/lib/i18n/server";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: "/services",
    title: "Services - Transport et Accompagnement Omra",
    description: "Découvrez nos services d'accompagnement et de transport pour votre Omra à La Mecque. Transport aéroport, visites guidées et services sur mesure pour votre voyage spirituel.",
    keywords: [
      "services Omra",
      "transport La Mecque",
      "accompagnement Omra",
      "transport aéroport",
      "visites guidées La Mecque",
      "services pèlerinage",
    ],
  });
}

export default function ServicesLayout({ children }: Props) {
  return children;
}
