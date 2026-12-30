"use client";

import { motion } from "framer-motion";
import { TestimonialItem, useTestimonials } from "@/hooks/useTestimonials";
import { SectionTitle } from "../../../ui/SectionTitle";
import { TestimonialsRow } from "./testimonials-rows-1";
import Loader from "@/components/ui/Loader";
import Link from "@/components/i18n/Link";
import { useI18n } from "@/components/i18n/I18nProvider";
import { ArrowRight } from "lucide-react";


const sliceRows = (arr: TestimonialItem[]) => {
  const half = Math.ceil(arr.length / 2)
  return { first: arr.slice(0, half), second: arr.slice(half) }
}

export const TestimonialSectionHorizontal = () => {
  const { locale, t } = useI18n()
  const { data, loading } = useTestimonials()
  const { first, second } = sliceRows(data ?? [])
  return (
    <section className="relative w-full mx-auto max-w-7xl px-5 md:px-16 xl:px-24 2xl:px-0 flex flex-col items-center justify-center gap-4 pt-4 pb-16 md:pb-24">
      <div className="relative w-full h-full flex flex-col md:flex-row items-center justify-center">
      <SectionTitle 
        label="Avis Client" 
        title="Témoignages" 
        text="Nous sommes fiers de notre travail et de la satisfaction de nos clients. Nous sommes toujours à la recherche de nouvelles façons de nous améliorer et de vous offrir un service de qualité." />
      </div>
      {loading ? (
        <Loader label="Chargement des avis..." />
      ) : (
        <div className="container z-10 mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center max-w-[540px] mx-auto"
          >
          </motion.div>

          {locale !== 'fr' && <p className="text-center text-sm text-stone-600">{t("Avis traduits du français.")}</p>}
          {/* Le défilement va toujours de droite à gauche ; chaque carte garde le sens de sa langue */}
          <div dir="ltr" className="flex flex-col justify-center gap-6 mt-10 [mask-image:linear-gradient(to_right,transparent,black_25%,black_75%,transparent)] w-full overflow-hidden">
            <TestimonialsRow testimonials={first} duration={70} />
            <TestimonialsRow testimonials={second} className="hidden md:block" duration={76} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <Link
              href="/avis"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium shadow-lg hover:shadow-xl"
            >
              {t("Voir tous les avis")}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </motion.div>
        </div>
      )}
    </section>
  );
};

