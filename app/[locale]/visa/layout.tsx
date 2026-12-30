import type { Metadata } from "next";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getI18n } from "@/lib/i18n/server";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: "/visa",
    title: "Visa Omra - Demande de Visa pour l'Arabie Saoudite",
    description: "Obtenez votre visa Omra pour l'Arabie Saoudite. Formules de visa disponibles, simulateur d'éligibilité et envoi de documents en ligne. Simplifiez vos démarches administratives.",
    keywords: [
      "visa Omra",
      "visa Arabie Saoudite",
      "demande visa",
      "e-visa Arabie Saoudite",
      "visa pèlerinage",
      "visa touristique Arabie Saoudite",
      "éligibilité visa",
    ],
  });
}

export default function VisaLayout({ children }: Props) {
  return children;
}
