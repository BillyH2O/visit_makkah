import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import MotifFrame from "@/components/ui/MotifFrame";
import ReservationForm from "@/components/features/reservation/ReservationForm";

export const metadata: Metadata = {
  title: "Réservez votre formule",
  description: "Envoyez votre demande de réservation à VisitMakkah ou payez directement en ligne.",
  robots: { index: false, follow: true },
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ReservationPage({ searchParams }: Props) {
  const params = await searchParams;
  const get = (key: string) => (typeof params[key] === "string" ? params[key] : "");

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
