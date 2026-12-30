import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { SecondPart } from "@/components/layout/SecondPart";
import { ServicesSection } from "@/components/features/services/ServicesSection";
import MotifFrame from "@/components/ui/MotifFrame";
import { SERVICE_TYPES, serviceHref } from "@/lib/services";

type Props = { searchParams: Promise<{ type?: string | string[] }> };

/** Chaque type de service a son propre titre et sa propre adresse pour Google */
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { type } = await searchParams;
  const service = SERVICE_TYPES.find(({ value }) => value === type);
  if (!service) return {};
  const url = serviceHref(service.value);
  const { title, description } = service;
  return { title, description, openGraph: { title, description, url }, twitter: { title, description }, alternates: { canonical: url } };
}

export default async function Services({ searchParams }: Props) {
  const { type } = await searchParams;

  return (
    <div className="min-h-screen w-full font-sans">
      <Navbar />
      <MotifFrame>
        <ServicesSection type={SERVICE_TYPES.find(({ value }) => value === type)?.value} />
      </MotifFrame>
      <SecondPart from="#F7F5F1" />
    </div>
  );
}
