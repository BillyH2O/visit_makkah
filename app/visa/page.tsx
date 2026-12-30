"use client";
import { Navbar } from "@/components/layout/navbar";
import { heroData } from "@/data/features/visa/hero";
import HeroSection from "@/components/ui/hero/HeroSection";
import { SecondPart } from "@/components/layout/SecondPart";
import MotifFrame from "@/components/ui/MotifFrame";
import { SectionTitle } from "@/components/ui/SectionTitle";
import FormuleStandard from "@/components/features/visa/FormuleStandard";
import EligibilitySimulator from "@/components/features/visa/EligibilitySimulator";
import VisaUploadForm from "@/components/features/visa/VisaUploadForm";

export default function Visa() {
  return (
    <div className="min-h-screen w-full font-sans dark:bg-black">
        <Navbar />
        <HeroSection 
        backgroundImage={heroData.backgroundImage}
        title={heroData.title}
        description={heroData.description}
        button1Label={heroData.buttons.primary.label}
        button2Label={heroData.buttons.secondary.label}
        id={heroData.buttons.primary.href}
        id2={heroData.buttons.secondary.href}
      />
        <MotifFrame>
        <section id="visa" className="w-full bg-[#F7F5F1] px-5 py-14 md:px-16 md:py-20 xl:px-24 2xl:px-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-16 md:gap-20">
            <div className="flex w-full flex-col items-center gap-10">
            <SectionTitle
                label="Offres"
                title="Formules visa"
                text="Choisissez la formule spirituelle qui vous correspond"
            />
            
            <FormuleStandard/>
            </div>
          
            <div className="flex w-full flex-col items-center gap-10">
            <SectionTitle
                label="Vérification"
                title="Simulateur d'éligibilité"
                text="Vérifiez votre éligibilité pour obtenir un visa saoudien selon votre situation"
            />
            <EligibilitySimulator id="eligibility" />
            </div>
            
            <div className="flex w-full flex-col items-center gap-10">
            <SectionTitle
                label="Documents"
                title="Envoi de documents"
                text="Téléversez vos documents nécessaires pour votre demande de visa"
            />
            <VisaUploadForm id="visa-documents" />
            </div>
        </div>

        </section>
        </MotifFrame>

        <SecondPart from="#F7F5F1" />
    </div>
  )
}