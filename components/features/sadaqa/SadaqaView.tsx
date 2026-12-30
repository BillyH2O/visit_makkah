"use client";

import { Fragment } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import Link from "@/components/i18n/Link";
import { Navbar } from "@/components/layout/navbar";
import { SecondPart } from "@/components/layout/SecondPart";
import { getSadaqaContent } from "@/lib/sadaqa-content";
import type { ProductDTO } from "@/types/product";
import MotifFrame from "@/components/ui/MotifFrame";
import SadaqaCard from "./SadaqaCard";
import SadaqaHero from "./SadaqaHero";
import SadaqaOrderForm from "./SadaqaOrderForm";

const htmlClass =
  "text-[15px] leading-relaxed [&_li]:mb-1 [&_p]:mb-4 [&_strong]:text-ink [&_ul]:mb-4 [&_ul]:list-outside! [&_ul]:list-disc [&_ul]:ps-5 [&>br]:hidden";

const SadaqaView = ({ product, others }: { product: ProductDTO; others: ProductDTO[] }) => {
  const { t, html, price } = useI18n();
  const content = getSadaqaContent(product);
  const steps = [
    "Vous choisissez la quantité et la personne à qui vous dédiez votre sadaqa.",
    "Vous réglez en ligne par carte, en toute sécurité.",
    content.lastStep,
  ];

  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <SadaqaHero
        label={content.label ?? "Sadaqa"}
        title={content.title}
        description={content.description ?? product.description ?? ""}
        price={price(product.unitAmount)}
        unit={content.unit}
        image={content.image}
        imageAlt={content.imageAlt ?? content.title}
        imageClassName={content.imageClassName}
        imageNote={content.imageNote}
        tallImage={content.tallImage}
      />

      <MotifFrame>
      <section id="sadaqa" className="w-full scroll-mt-20 bg-[#F7F5F1] px-5 py-12 font-body text-black md:px-16 md:py-16">
        <div id="commander" className="mx-auto max-w-5xl scroll-mt-24">
        {product.unitAmount != null ? (
          <SadaqaOrderForm
            key={product.id}
            productId={product.id}
            title={content.title}
            unitAmount={product.unitAmount}
            unit={content.unit}
            quantityLabel={content.quantityLabel ?? "Quantité"}
            forOthersOnly={content.forOthersOnly}
            infoLabel={product.infoLabel || undefined}
            contains={content.contains}
          />
        ) : (
          <Link href="/contact" className="block rounded-xl bg-primary p-6 text-center font-semibold text-primary-foreground">{t("Nous contacter")}</Link>
        )}
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-10 border-t border-stone-300 pt-10 md:mt-16 md:pt-14 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{t("La valeur de cette aumône")}</h2>
              {content.value ? (
                <>
                  <figure className="mt-5">
                    <blockquote className="font-display text-xl font-semibold leading-relaxed text-ink md:text-2xl md:leading-relaxed">
                      {/* ﷺ reste en graisse normale : en gras, il devient illisible */}
                      {t(content.value.hadith).split("ﷺ").map((part, index) => (
                        <Fragment key={index}>
                          {index > 0 && <span className="font-body font-normal">ﷺ</span>}
                          {part}
                        </Fragment>
                      ))}
                    </blockquote>
                    <figcaption className="mt-3 text-sm text-stone-600">{t(content.value.source)}</figcaption>
                  </figure>
                  <p className="mt-5 text-[15px] leading-relaxed md:text-base">{t(content.value.text)}</p>
                </>
              ) : (
                <div className={`mt-5 ${htmlClass}`} dangerouslySetInnerHTML={{ __html: html(product.longDescriptionHtml || "") }} />
              )}
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{t("Comment ça se passe")}</h2>
              <ol className="mt-5 space-y-4">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-4">
                    <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="pt-1.5 text-[15px] leading-relaxed md:text-base">{t(step)}</span>
                  </li>
                ))}
              </ol>
            </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="w-full bg-white px-5 py-12 font-body text-black md:px-16 md:py-16 xl:px-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{t("Nos autres sadaqas")}</h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {others.map((other) => (
                <li key={other.id}><SadaqaCard product={other} /></li>
              ))}
            </ul>
          </div>
        </section>
      )}
      </MotifFrame>

      <SecondPart />
    </div>
  );
};

export default SadaqaView;
