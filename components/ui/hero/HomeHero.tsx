"use client";

import Image from "next/image";
import { useI18n } from "@/components/i18n/I18nProvider";
import Link from "@/components/i18n/Link";
import { rich } from "@/components/i18n/rich";
import { heroData } from "@/data";

const ctaClass =
  "inline-flex h-12 items-center justify-center rounded-lg px-6 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export const HomeHero = () => {
  const { t } = useI18n();
  const { primary, secondary } = heroData.buttons;

  return (
    <section className="relative w-full overflow-hidden bg-ink pt-20 font-body text-white">
      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-4 md:px-10 lg:min-h-[calc(100svh-5rem)] lg:justify-center xl:px-0">
        <div className="relative z-10 flex flex-col items-start gap-6 py-12 lg:max-w-[620px] lg:py-20">
          <p className="rounded-full border border-primary/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-primary sm:text-xs">
            {t(heroData.label)}
          </p>
          <h1 className="font-display text-[2rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            {t(heroData.title)}
          </h1>
          <p className="max-w-[480px] text-base leading-relaxed text-white/90 sm:text-lg">
            {t(heroData.description)}
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href={primary.href} className={`${ctaClass} bg-primary text-primary-foreground hover:bg-primary/85`}>
              {t(primary.label)}
              <span aria-hidden className="ms-2 inline-block rtl:-scale-x-100">→</span>
            </Link>
            <Link href={secondary.href} className={`${ctaClass} border border-white/60 bg-ink/40 text-white hover:bg-white/10`}>
              {t(secondary.label)}
            </Link>
          </div>
          <p className="text-sm text-white/90">
            {rich(t("{years} d'expérience · {languages}"), {
              years: <strong className="font-semibold text-primary">{t("10 ans")}</strong>,
              languages: <strong className="font-semibold text-primary">{t("Arabe, français et anglais")}</strong>,
            })}
          </p>
        </div>
      </div>

      {/* Sous le texte sur mobile, à droite et fondue vers la gauche sur grand écran */}
      <div className="relative h-[420px] w-full sm:h-[560px] lg:absolute lg:bottom-0 lg:end-0 lg:top-20 lg:h-auto lg:w-[60%]">
        <Image
          src={heroData.image}
          alt={t(heroData.imageAlt)}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-[50%_60%]"
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-ink to-transparent lg:hidden" />
        <div className="absolute inset-y-0 -start-0.5 hidden w-[45%] bg-linear-to-r rtl:bg-linear-to-l from-ink from-5% via-ink/75 to-transparent lg:block" />
      </div>
    </section>
  );
};
