import type { Metadata } from "next";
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
    <ReservationForm initialProductId={get("produit")} initialDate={get("date")} initialPeople={Number(get("personnes"))} />
  );
}
