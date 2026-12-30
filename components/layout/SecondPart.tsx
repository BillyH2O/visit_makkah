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
  /** false quand la page montre déjà les avis plus haut */
  testimonials?: boolean;
};

export const SecondPart = ({ from = "#FFFFFF", testimonials = true }: Props) => {
  return (
    <>
      <div className="relative w-full h-full">
        <div className="relative w-full h-full">
              <div className="relative w-full flex flex-col items-center justify-center">
              <WhyUs from={from} />
              <FaqSection />
              <Image src="/images/nabawi.png" alt="Motif" width={100} height={100} className="absolute right-0 -bottom-7 object-cover" />
              </div>
              {testimonials && <TestimonialSectionHorizontal />}
          <Image src="/images/Kaaba.png" alt="Motif" width={100} height={100} className="absolute left-0 bottom-0 object-cover" />
        </div>  
        <div className="bg-ink relative w-full h-full">
            <section className="w-full mx-auto max-w-7xl px-4 sm:px-12 xl:px-32 2xl:px-0 pt-12 pb-20 lg:pt-20 lg:pb-32 flex flex-col items-center justify-center relative z-20">
                <UpsellSection />
            </section>
        </div>
        {/* Suite des barres qui commencent plus haut dans chaque page */}
        <MotifDoor side="left" fade={false} />
        <MotifDoor side="right" fade={false} />
      </div>
      <Footer />
    </>
  )
}