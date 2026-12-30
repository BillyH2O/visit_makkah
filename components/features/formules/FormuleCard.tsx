import { useMemo, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/MainButton";
import { DatePicker } from "@/components/ui/DatePicker";
import Selector from "@/components/ui/Selector";
import { getFormuleImage, premiumImages } from "@/data/features/formules/images";
import { useDepositSettings } from "@/hooks/useDepositSettings";
import { useProductAvailability } from "@/hooks/useProductAvailability";
import { useProductPriceForDate } from "@/hooks/useProductPriceForDate";
import { calculatePrice } from "@/lib/pricing";
import { isTransport, reservationHref } from "@/lib/reservation";
import { cn } from "@/lib/utils";
import type { ProductDTO } from "@/types/product";

type Metadata = { includedPeople?: number; extraPerPersonCents?: number; imageClassName?: string };

// "YYYY-MM-DD" en date locale, pas UTC
const parseLocalDate = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

type Props = { product: ProductDTO; featured?: boolean; /** Hauteur selon le texte, sans place réservée pour aligner les prix */ fitContent?: boolean; className?: string };

/** Carte commune aux formules et aux services */
const FormuleCard = ({ product, featured = false, fitContent = false, className }: Props) => {
  const [peopleCount, setPeopleCount] = useState<number | undefined>(undefined);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const { data: availability } = useProductAvailability(product.id);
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

  const title = product.detailTitle || product.name;
  const photo = getFormuleImage(product.slug);
  const byVehicle = isTransport(product);

  return (
    <article
      className={cn(
        "flex flex-col rounded-xl bg-white text-black",
        featured ? "border-2 border-ink" : "border border-stone-200",
        className
      )}
    >
      {/* Photo jusqu'aux bords de la carte */}
      <div className="aspect-[10/7] overflow-hidden rounded-t-[10px]">
      {featured ? (
        <div className="grid h-full grid-cols-2 grid-rows-2 gap-1">
          {premiumImages.map((image, index) => (
            <div key={image.src} className={cn("relative", index === 0 && "row-span-2")}>
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 150px, 50vw" className={cn("object-cover", image.className)} />
            </div>
          ))}
        </div>
      ) : (
        <Image
          src={photo?.src || product.imageUrl || "/images/placeholder.png"}
          alt={photo?.alt || title}
          width={600}
          height={420}
          className={cn("h-full w-full object-cover", photo ? photo.className : metadata?.imageClassName)}
        />
      )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
      <h2 className="font-display text-xl font-bold leading-snug text-ink">{title}</h2>
      <div
        className="mt-3 flex-1 text-sm leading-relaxed [&_ul]:list-outside [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
        dangerouslySetInnerHTML={{ __html: product.longDescriptionHtml || "" }}
      />

      <div className="mt-6 flex flex-wrap items-baseline gap-2">
        <span className="font-display text-3xl font-bold text-primary">
          {price != null ? `${price}€` : "Sur devis"}
        </span>
        {price != null && oldPrice != null && oldPrice > price && (
          <span className="text-lg text-stone-500 line-through">{oldPrice}€</span>
        )}
      </div>
      <div className={cn("mt-2 text-xs leading-relaxed text-stone-600", !fitContent && "min-h-[3.75rem]")}>
        {priceData?.periodName && <p className="font-medium text-ink">Prix {priceData.periodName}</p>}
        {extraPerPersonCents > 0 && includedPeople > 0 && (
          <p>+{Math.round(extraPerPersonCents / 100)}€ par personne supplémentaire</p>
        )}
        {depositEnabled && price != null && <p>Acompte de {depositPercent} %, le reste à payer sur place.</p>}
      </div>

      <div className="mt-3 flex flex-col gap-3">
        <DatePicker
          date={selectedDate}
          onSelect={setSelectedDate}
          availableDates={availableDates}
          unavailableDates={unavailableDates}
          placeholder="Choisir une date"
          className="h-11"
        />
        <Selector
          value={peopleCount}
          onValueChange={setPeopleCount}
          isTransport={byVehicle}
          placeholder={byVehicle ? "Nombre de véhicules" : undefined}
          label={byVehicle ? "Nombre de véhicules" : undefined}
          triggerClassName="w-full! h-11!"
        />
        <Button
          label={price != null ? "Réserver" : "Demander un devis"}
          variant="primary"
          size="sm"
          href={reservationHref(product.id, { date: selectedDate, people: peopleCount })}
          className={cn(
            "mt-2 h-11 w-full rounded-lg font-semibold",
            featured && "border-ink bg-ink text-white hover:border-ink hover:bg-ink/90"
          )}
        />
      </div>
      </div>
    </article>
  );
};

export default FormuleCard;
