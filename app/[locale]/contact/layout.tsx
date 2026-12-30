import type { Metadata } from "next";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getI18n } from "@/lib/i18n/server";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: "/contact",
    title: "Contact",
    description: "Contactez VisitMakkah pour vos questions sur l'Omra, les visas, les formules et les services. Email : visitmakkah@visit-makkah.fr | WhatsApp : +966 54 731 9133",
    keywords: [
      "contact VisitMakkah",
      "support Omra",
      "aide pèlerinage",
      "questions visa",
    ],
  });
}

export default function ContactLayout({ children }: Props) {
  return children;
}
