"use client";
import { Navbar } from "@/components/layout/navbar";
import { SecondPart } from "@/components/layout/SecondPart";
import { FormulesSection } from "@/components/features/formules/FormulesSection";

export default function Formules() {
  return (
    <div className="min-h-screen w-full font-sans dark:bg-black">
        <Navbar />
        <FormulesSection />
        <SecondPart from="#F7F5F1" />
    </div>
  )
}