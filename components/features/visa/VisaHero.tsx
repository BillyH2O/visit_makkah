"use client";

import Image from "next/image";
import { useI18n } from "@/components/i18n/I18nProvider";
import { heroData } from "@/data/features/visa/hero";

const ctaClass = "inline-flex h-12 items-center justify-center rounded-lg px-6 text-[15px] font-medium transition-colors";

const VisaHero = () => {
  const { t } = useI18n();
  const { label, title, description, image, buttons } = heroData;
  return (
    <section className="relative w-full overflow-hidden bg-ink pt-20 font-body text-white">
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-4 md:px-10 lg:min-h-[520px] xl:px-0">
        <div className="flex flex-col items-start gap-5 py-12 lg:max-w-[520px]">
          <p className="rounded-full border border-primary/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-primary sm:text-xs">{t(label)}</p>
          <h1 className="font-display text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{t(title)}</h1>
          <p className="text-base leading-relaxed text-white/90 sm:text-lg">{t(description)}</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={buttons.primary.href} className={`${ctaClass} bg-primary text-primary-foreground hover:bg-primary/85`}>{t(buttons.primary.label)}</a>
            <a href={buttons.secondary.href} className={`${ctaClass} border border-white/60 bg-ink/40 hover:bg-white/10`}>{t(buttons.secondary.label)}</a>
          </div>
        </div>
      </div>
      {/* Sous le texte sur mobile, à droite et fondue vers la gauche sur grand écran */}
      <div className="relative h-[260px] w-full sm:h-[400px] lg:absolute lg:bottom-0 lg:end-0 lg:top-20 lg:h-auto lg:w-[60%]">
        <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-[70%_50%]" />
        <div className="absolute inset-x-0 top-0 h-20 bg-linear-to-b from-ink to-transparent lg:hidden" />
        <div className="absolute inset-y-0 -start-0.5 hidden w-[45%] bg-linear-to-r rtl:bg-linear-to-l from-ink from-5% via-ink/70 to-transparent lg:block" />
      </div>
    </section>
  );
};

export default VisaHero;
