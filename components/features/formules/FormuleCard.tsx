import { useMemo, useState } from "react";
import Image from "next/image";
import { useI18n } from "@/components/i18n/I18nProvider";
import CardDescription from "@/components/features/formules/CardDescription";
import Button from "@/components/ui/MainButton";
import { DatePicker } from "@/components/ui/DatePicker";
import PhotoBadge from "@/components/ui/PhotoBadge";
import Selector from "@/components/ui/Selector";
import { getFormuleImage, premiumImages } from "@/data/features/formules/images";
import { useDepositSettings } from "@/hooks/useDepositSettings";
import { useProductAvailability } from "@/hooks/useProductAvailability";
import { useProductPriceForDate } from "@/hooks/useProductPriceForDate";
import { calculatePrice } from "@/lib/pricing";
import { isTransport, needsDate, reservationHref } from "@/lib/reservation";
import { cn } from "@/lib/utils";
import type { ProductDTO } from "@/types/product";

type Metadata = { includedPeople?: number; extraPerPersonCents?: number; imageClassName?: string };

// "YYYY-MM-DD" en date locale, pas UTC
const parseLocalDate = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

type Props = { product: ProductDTO; featured?: boolean; className?: string };

/** Carte commune aux formules, aux services et aux visas */
const FormuleCard = ({ product, featured = false, className }: Props) => {
  const { t, html, money } = useI18n();
  const [peopleCount, setPeopleCount] = useState<number | undefined>(undefined);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const withDate = needsDate(product.categoryCode);
  const { data: availability } = useProductAvailability(withDate ? product.id : undefined);
  const { data: priceData } = useProductPriceForDate(product.id, selectedDate);
  const { depositEnabled, depositPercent } = useDepositSettings();

  const metadata = product.metadata as Metadata | null;
  const includedPeople = metadata?.includedPeople ?? 0;
  // Les tarifs de la période choisie passent avant ceux du produit
  const extraPerPersonCents = priceData?.extraPerPersonCents ?? metadata?.extraPerPersonCents ?? 0;
  const priceFor = (cents?: number | null) => {
    const price = calculatePrice(cents != null ? cents / 100 : null, peopleCount, includedPeople, extraPerPersonCents);
    return price != null ? Math.round(price) : null;
  };
  const price = priceFor(priceData?.unitAmount ?? product.unitAmount);
  const oldPrice = priceFor(priceData?.compareAtAmount ?? (product.firstUnitAmount || null));

  const availableDates = useMemo(() => availability?.availableDates.map(parseLocalDate) ?? [], [availability]);
  const unavailableDates = useMemo(() => availability?.unavailableDates.map(parseLocalDate) ?? [], [availability]);

  const title = t(product.detailTitle || product.name);
  const photo = getFormuleImage(product.slug);
  const byVehicle = isTransport(product);
  // Même règle que le paiement : un visa se règle en entier
  const withDeposit = depositEnabled && product.categoryCode !== "VISA";

  return (
    <article
      className={cn(
        "flex flex-col rounded-xl bg-white text-black",
        featured ? "border-2 border-ink" : "border border-stone-200",
        className
      )}
    >
      {/* Photo jusqu'aux bords de la carte */}
      <div className="relative aspect-video overflow-hidden rounded-t-[10px]">
      {featured && <PhotoBadge label="Recommandée" />}
      {featured ? (
        <div className="grid h-full grid-cols-2 grid-rows-2 gap-1">
          {premiumImages.map((image, index) => (
            <div key={image.src} className={cn("relative", index === 0 && "row-span-2")}>
              <Image src={image.src} alt={t(image.alt)} fill sizes="(min-width: 1280px) 150px, 50vw" className={cn("object-cover", image.className)} />
            </div>
          ))}
        </div>
      ) : (
        <Image
          src={photo?.src || product.imageUrl || "/images/placeholder.png"}
          alt={photo ? t(photo.alt) : title}
          width={600}
          height={420}
          className={cn("h-full w-full object-cover", photo ? photo.className : metadata?.imageClassName)}
        />
      )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
      <h2 className="font-display text-xl font-bold leading-snug text-ink">{title}</h2>
      <CardDescription html={html(product.longDescriptionHtml || "")} title={title} />

      <div className="mt-4 flex flex-wrap items-baseline gap-2">
        <span className="font-display text-3xl font-bold text-primary">
          {price != null ? money(price) : t("Sur devis")}
        </span>
        {price != null && oldPrice != null && oldPrice > price && (
          <span className="text-lg text-stone-500 line-through">{money(oldPrice)}</span>
        )}
      </div>
      <div className={cn("mt-1 text-xs leading-relaxed text-stone-600", withDate && "min-h-5")}>
        {priceData?.periodName && <p className="font-medium text-ink">{t("Prix {period}", { period: t(priceData.periodName) })}</p>}
        {extraPerPersonCents > 0 && includedPeople > 0 && (
          <p>{t("+{price} par personne supplémentaire", { price: money(Math.round(extraPerPersonCents / 100)) })}</p>
        )}
        {withDeposit && price != null && <p>{t("Acompte de {percent} %, le reste à payer sur place.", { percent: depositPercent })}</p>}
      </div>

      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-2">
        {withDate && (
          <DatePicker
            compact
            date={selectedDate}
            onSelect={setSelectedDate}
            availableDates={availableDates}
            unavailableDates={unavailableDates}
            placeholder="Date"
          />
        )}
        <Selector
          value={peopleCount}
          onValueChange={setPeopleCount}
          isTransport={byVehicle}
          compact
          placeholder={byVehicle ? "Véhicules" : withDate ? "Personnes" : "Nombre de personnes"}
          className={withDate ? undefined : "col-span-2"}
          label={byVehicle ? "Nombre de véhicules" : undefined}
          triggerClassName="w-full! h-11! px-3"
        />
        <Button
          label={t(price != null ? "Réserver" : "Demander un devis")}
          variant="primary"
          size="sm"
          href={reservationHref(product.id, { date: selectedDate, people: peopleCount })}
          className={cn(
            "col-span-2 mt-1 h-11 w-full rounded-lg font-semibold",
            featured && "border-ink bg-ink text-white hover:border-ink hover:bg-ink/90"
          )}
        />
      </div>
      </div>
    </article>
  );
};

export default FormuleCard;
