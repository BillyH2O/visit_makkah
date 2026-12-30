import { Navbar } from "@/components/layout/navbar";
import { SecondPart } from "@/components/layout/SecondPart";
import { ServicesSection } from "@/components/features/services/ServicesSection";
import { SERVICE_TYPES } from "@/lib/services";

export default async function Services({ searchParams }: { searchParams: Promise<{ type?: string | string[] }> }) {
  const { type } = await searchParams;

  return (
    <div className="min-h-screen w-full font-sans">
      <Navbar />
      <ServicesSection type={SERVICE_TYPES.find(({ value }) => value === type)?.value} />
      <SecondPart from="#F7F5F1" />
    </div>
  );
}
