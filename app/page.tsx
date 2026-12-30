"use client";
import { HomeHero } from "@/components/ui/hero/HomeHero";
import { Navbar } from "@/components/layout/navbar";
import { OfferSection } from "@/components/features/landing/offer/OfferSection";
import { ServiceSection } from "@/components/features/landing/service/ServiceSection";
import { SadaqaSection } from "@/components/features/landing/SadaqaSection";
import { AboutSection } from "@/components/features/landing/AboutSection";
import MotifStrip from "@/components/ui/MotifStrip";
import { VideoSection } from "@/components/features/landing/video/Video";
import PresentationSection from "@/components/features/landing/presentation/PresentationSection";
import { SecondPart } from "@/components/layout/SecondPart";

export default function Home() {
  return (
    <div className="min-h-screen w-full font-sans dark:bg-black">
      <Navbar />
      <HomeHero />
      <div className="relative w-full h-full">
        <section className="w-full py-24 mx-auto max-w-7xl px-4 sm:px-12 xl:px-32 2xl:px-0 flex flex-col items-center justify-center gap-64 relative">
          <OfferSection />
          <ServiceSection />
          <SadaqaSection />
        </section>
        <MotifStrip side="left" />
        <MotifStrip side="right" />
      </div>

      <VideoSection />
      <PresentationSection />
      <AboutSection />

      <SecondPart />
    </div>
  );
}