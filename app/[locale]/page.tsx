"use client";
import { HomeHero } from "@/components/ui/hero/HomeHero";
import { Navbar } from "@/components/layout/navbar";
import { OfferSection } from "@/components/features/landing/offer/OfferSection";
import { TestimonialSectionHorizontal } from "@/components/features/landing/avis/TestimonialSectionHorizontal";
import { ServiceSection } from "@/components/features/landing/service/ServiceSection";
import { SadaqaSection } from "@/components/features/landing/SadaqaSection";
import MotifFrame from "@/components/ui/MotifFrame";
import MotifStrip from "@/components/ui/MotifStrip";
import { VideoSection } from "@/components/features/landing/video/Video";
import PresentationSection from "@/components/features/landing/presentation/PresentationSection";
import { SecondPart } from "@/components/layout/SecondPart";

// La marge laisse la place aux barres décoratives sur les côtés
const containerClass = "relative z-10 mx-auto max-w-7xl px-5 py-14 md:px-16 md:py-20 xl:px-24 2xl:px-0";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-white">
      <Navbar />
      <HomeHero />
      <div className="relative">
        <MotifStrip side="left" />
        <MotifStrip side="right" />
        <div className={containerClass}><OfferSection /></div>
        <TestimonialSectionHorizontal />
      </div>
      {/* Les barres vont des services jusqu'en bas de page */}
      <MotifFrame>
        <div className="bg-[#F7F5F1]">
          <div className={containerClass}><ServiceSection /></div>
        </div>
        <div className={containerClass}><SadaqaSection /></div>
        <VideoSection />
        <PresentationSection />
      </MotifFrame>
      <SecondPart from="#F7F5F1" testimonials={false} />
    </div>
  );
}
