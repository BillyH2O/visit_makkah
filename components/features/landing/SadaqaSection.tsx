import Image from "next/image";
import Link from "@/components/i18n/Link";
import { useI18n } from "@/components/i18n/I18nProvider";
import SadaqaCard from "@/components/features/sadaqa/SadaqaCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { sadaqaData } from "@/data";
import { FEATURED_SADAQA } from "@/data/features/sadaqa/content";
import { useProductsByCategory } from "@/hooks/useProducts";
import { getSadaqaContent } from "@/lib/sadaqa-content";
import { cn } from "@/lib/utils";

export const SadaqaSection = () => {
  const { t, price } = useI18n();
  const { data } = useProductsByCategory("SADAQA");
  const products = data ?? [];
  const featured = products.find((p) => p.slug === FEATURED_SADAQA);
  const others = products.filter((p) => p !== featured);
  const content = featured && getSadaqaContent(featured);

  return (
    <section className="flex w-full flex-col gap-10">
      <SectionTitle {...sadaqaData.text} />
      <div className={cn("grid gap-5", featured && "lg:grid-cols-2")}>
        {featured && content && (
          <Link href="/sadaqa" className="group relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-xl bg-ink font-body text-white">
            <Image
              src={content.image}
              alt={t(content.imageAlt ?? "")}
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className={cn("object-cover transition-transform duration-300 group-hover:scale-[1.03]", content.imageClassName)}
            />
            <span className="absolute inset-0 bg-linear-to-t from-ink from-10% via-ink/60 via-45% to-transparent to-75%" />
            <span className="relative p-5 sm:p-7">
              <span className="block font-display text-2xl font-bold leading-tight sm:text-3xl">{t(content.title)}</span>
              <span className="mt-2 block max-w-md text-[15px] leading-relaxed text-white/90">{t(content.description ?? "")}</span>
              <span className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="rounded-lg bg-primary px-5 py-3 text-[15px] font-semibold text-primary-foreground transition-colors group-hover:bg-primary/85">
                  {t("Offrir de l’eau")}
                </span>
                <span>
                  <span className="font-display text-2xl font-bold text-primary">{price(featured.unitAmount)}</span>
                  {content.unit && <span className="ms-2 text-sm">{t(content.unit)}</span>}
                </span>
              </span>
            </span>
          </Link>
        )}
        <ul className={cn("grid grid-cols-2 gap-3 sm:gap-5", !featured && "lg:grid-cols-4")}>
          {others.map((p) => (
            <li key={p.id}><SadaqaCard product={p} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SadaqaSection;
