import FaqSection from "../features/landing/faq/FaqSection"
import { UpsellSection } from "../features/landing/upsell/UpsellSection"
import { Footer } from "./footer"
import { WhyUs } from "../features/landing/WhyUs"
import MotifDoor from "../ui/MotifDoor"
import Image from "next/image"
import { TestimonialSectionHorizontal } from "../features/landing/avis/TestimonialSectionHorizontal"

type Props = {
  /** Couleur de la section juste au-dessus, pour un fondu sans coupure */
  from?: string;
  /** false quand les barres commencent déjà plus haut dans la page */
  fadeMotif?: boolean;
};

export const SecondPart = ({ from = "#FFFFFF", fadeMotif = true }: Props) => {
  return (
    <>
      <div className="relative w-full h-full">
        <div className="relative w-full h-full">
              <div className="relative w-full flex flex-col items-center justify-center">
              <WhyUs from={from} />
              <FaqSection />
              <Image src="/images/nabawi.png" alt="Motif" width={100} height={100} className="absolute right-0 -bottom-7 object-cover" />
              </div>
              <TestimonialSectionHorizontal />
          <Image src="/images/Kaaba.png" alt="Motif" width={100} height={100} className="absolute left-0 bottom-0 object-cover" />
        </div>  
        <div className="bg-[#000904] relative w-full h-full">
            <section className="w-full mx-auto max-w-7xl px-4 sm:px-12 xl:px-32 2xl:px-0 py-12 lg:py-20 flex flex-col items-center justify-center relative z-20">
                <UpsellSection />
            </section>
        </div>
        <MotifDoor side="left" fade={fadeMotif} />
        <MotifDoor side="right" fade={fadeMotif} />
      </div>
      <Footer />
    </>
  )
}