"use client";
import { Navbar } from "@/components/layout/navbar";
import { SecondPart } from "@/components/layout/SecondPart";
import { FormulesSection } from "@/components/features/formules/FormulesSection";

export default function Formules() {
  return (
    <div className="min-h-screen w-full font-sans dark:bg-black">
        <Navbar />
        <FormulesSection />
        <SecondPart from="#E9F2FC" />
    </div>
  )
}