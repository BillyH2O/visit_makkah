import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { SecondPart } from "@/components/layout/SecondPart";
import { dedicationCards, sadaqaContent } from "@/data/features/sadaqa/content";
import { cn } from "@/lib/utils";
import type { ProductDTO } from "@/types/product";
import SadaqaHero from "./SadaqaHero";
import SadaqaOrderForm from "./SadaqaOrderForm";

type Content = {
  label?: string;
  title?: string;
  description?: string;
  unit?: string;
  quantityLabel?: string;
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
  imageNote?: string;
  tallImage?: boolean;
  forOthersOnly?: boolean;
  value?: { hadith: string; source: string; text: string };
};

const contentOf = (product: ProductDTO): Content =>
  (sadaqaContent as Record<string, Content>)[product.slug] ?? {};

const formatPrice = (cents?: number | null) =>
  cents != null ? `${(cents / 100).toLocaleString("fr-FR", { maximumFractionDigits: 2 })} €` : "Sur devis";

const htmlClass =
  "text-[15px] leading-relaxed [&_li]:mb-1 [&_p]:mb-4 [&_strong]:text-navy [&_ul]:mb-4 [&_ul]:list-outside! [&_ul]:list-disc [&_ul]:pl-5 [&>br]:hidden";

const SadaqaView = ({ product, others }: { product: ProductDTO; others: ProductDTO[] }) => {
  const content = contentOf(product);
  const name = product.detailTitle || product.name;

  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <SadaqaHero
        label={content.label ?? "Sadaqa"}
        title={content.title ?? name}
        description={content.description ?? product.description ?? ""}
        price={formatPrice(product.unitAmount)}
        unit={content.unit}
        image={content.image ?? (product.imageUrl || "/images/placeholder.png")}
        imageAlt={content.imageAlt ?? name}
        imageClassName={content.imageClassName}
        imageNote={content.imageNote}
        tallImage={content.tallImage}
      />

      <section id="sadaqa" className="w-full scroll-mt-20 bg-[#E9F2FC] px-4 py-12 font-body text-black md:px-10 md:py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy md:text-3xl">La valeur de cette aumône</h2>
            {content.value ? (
              <div className="mt-5 space-y-5 text-[15px] leading-relaxed md:text-base">
                <div>
                  <p>{content.value.hadith}</p>
                  <p className="mt-1 text-sm text-slate-600">{content.value.source}</p>
                </div>
                <p>{content.value.text}</p>
                <ul className="space-y-3">
                  {dedicationCards.map((card) => (
                    <li key={card.title} className="rounded-xl border-l-4 border-primary bg-white px-5 py-4">
                      <p className="font-semibold text-navy">{card.title}</p>
                      <p className="mt-0.5 text-[15px]">{card.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className={`mt-5 ${htmlClass}`} dangerouslySetInnerHTML={{ __html: product.longDescriptionHtml || "" }} />
            )}
          </div>

          {product.unitAmount != null ? (
            <SadaqaOrderForm
              key={product.id}
              productId={product.id}
              unitAmount={product.unitAmount}
              quantityLabel={content.quantityLabel ?? "Quantité"}
              forOthersOnly={content.forOthersOnly}
              infoLabel={product.infoLabel || undefined}
            />
          ) : (
            <Link href="/contact" className="rounded-xl bg-primary p-6 text-center font-semibold text-primary-foreground">Nous contacter</Link>
          )}
        </div>
      </section>

      {others.length > 0 && (
        <section className="w-full bg-white px-4 py-12 font-body text-black md:px-10 md:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl font-bold text-navy md:text-3xl">Nos autres sadaqas</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((other) => (
                <li key={other.id}>
                  <Link href={`/sadaqa/${other.slug}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 transition-shadow hover:shadow-lg">
                    <span className="relative block h-44 overflow-hidden">
                      <Image
                        src={contentOf(other).image ?? (other.imageUrl || "/images/placeholder.png")}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className={cn("object-cover transition-transform duration-300 group-hover:scale-105", contentOf(other).imageClassName)}
                      />
                    </span>
                    <span className="flex flex-1 flex-col gap-3 p-4">
                      <span className="flex-1 font-display text-lg font-bold leading-snug text-navy">
                        {contentOf(other).title ?? (other.detailTitle || other.name)}
                      </span>
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-display text-xl font-bold text-primary">{formatPrice(other.unitAmount)}</span>
                        <span className="text-sm font-semibold">Découvrir <span aria-hidden>→</span></span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <SecondPart />
    </div>
  );
};

export default SadaqaView;
