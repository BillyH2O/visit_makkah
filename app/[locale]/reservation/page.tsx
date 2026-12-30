import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import MotifFrame from "@/components/ui/MotifFrame";
import ReservationForm from "@/components/features/reservation/ReservationForm";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getI18n } from "@/lib/i18n/server";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    ...pageMetadata(await getI18n(params), {
      path: "/reservation",
      title: "Réservez votre formule",
      description: "Envoyez votre demande de réservation à VisitMakkah ou payez directement en ligne.",
    }),
    robots: { index: false, follow: true },
  };
}

export default async function ReservationPage({ searchParams }: Props) {
  const query = await searchParams;
  const get = (key: string) => (typeof query[key] === "string" ? query[key] : "");

  return (
    <>
      <Navbar />
      <MotifFrame>
        <ReservationForm initialProductId={get("produit")} initialDate={get("date")} initialPeople={Number(get("personnes"))} />
      </MotifFrame>
      <Footer />
    </>
  );
}
