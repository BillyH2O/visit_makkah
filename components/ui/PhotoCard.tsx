"use client";

import Image from "next/image";
import { useI18n } from "@/components/i18n/I18nProvider";
import Link from "@/components/i18n/Link";
import PhotoBadge from "@/components/ui/PhotoBadge";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  image: string;
  imageAlt?: string;
  imageClassName?: string;
  /** Petite étiquette sur la photo */
  badge?: string;
  title: string;
  text?: string;
  /** En centimes ; sans prix, la carte affiche « Sur devis » */
  price?: number | null;
  oldPrice?: number | null;
  priceLabel?: string;
  className?: string;
};

/** Carte photo commune à l'accueil et aux sadaqas */
const PhotoCard = ({ href, image, imageAlt = "", imageClassName, badge, title, text, price, oldPrice, priceLabel, className }: Props) => {
  const { t, price: format } = useI18n();
  return (
  <Link
    href={href}
    className={cn(
      "group flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white font-body text-black transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
      className
    )}
  >
    <span className="relative block aspect-[10/7] overflow-hidden">
      <Image
        src={image}
        alt={t(imageAlt)}
        fill
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        className={cn("object-cover transition-transform duration-300 group-hover:scale-105", imageClassName)}
      />
      {badge && <PhotoBadge label={badge} />}
    </span>
    <span className="flex flex-1 flex-col p-4 sm:p-5">
      <span className="font-display text-base font-bold leading-snug text-ink sm:text-lg">{t(title)}</span>
      {text && <span className="mt-1.5 text-sm leading-relaxed text-stone-600">{t(text)}</span>}
      <span className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-2 pt-4">
        <span>
          {priceLabel && price != null && <span className="block text-xs text-stone-600">{t(priceLabel)}</span>}
          <span className="font-display text-xl font-bold text-primary sm:text-2xl">{format(price)}</span>
          {price != null && oldPrice != null && oldPrice > price && (
            <span className="ms-2 text-sm text-stone-500 line-through">{format(oldPrice)}</span>
          )}
        </span>
        <span className="text-sm font-semibold">
          {t("Découvrir")} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">→</span>
        </span>
      </span>
    </span>
  </Link>
  );
};

export default PhotoCard;
