import type { Metadata } from "next";
import AvisList from "@/components/features/avis/AvisList";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import MotifFrame from "@/components/ui/MotifFrame";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getI18n } from "@/lib/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: "/avis",
    title: "Avis des pèlerins",
    description: "Les avis de pèlerins accompagnés par VisitMakkah pour leur Omra et leurs visites à Makkah et Médine.",
  });
}

export default function AvisPage() {
  return (
    <div className="min-h-screen w-full font-body">
      <Navbar />
      <MotifFrame className="bg-[#F7F5F1]">
        <section className="px-5 pb-20 pt-32 md:px-16 xl:px-24 2xl:px-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-10">
            <SectionTitle as="h1" label="Avis clients" title="Ce que disent nos pèlerins" />
            <AvisList items={testimonials} />
          </div>
        </section>
      </MotifFrame>
      <Footer />
    </div>
  );
}
