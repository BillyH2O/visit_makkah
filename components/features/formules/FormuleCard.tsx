import { useMemo, useState } from "react";
import Image from "next/image";
import CheckoutButton from "@/components/checkout/CheckoutButton";
import { DatePicker } from "@/components/ui/DatePicker";
import Selector from "@/components/ui/Selector";
import { useDepositSettings } from "@/hooks/useDepositSettings";
import { useProductAvailability } from "@/hooks/useProductAvailability";
import { useProductPriceForDate } from "@/hooks/useProductPriceForDate";
import { calculatePrice } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { ProductDTO } from "@/types/product";

type Metadata = { includedPeople?: number; extraPerPersonCents?: number; imageClassName?: string };

// Le montage enregistré pour la formule premium se recadre mal : on compose les trois photos ici
const FEATURED_IMAGES = [
  { src: "/images/makkah_illustration.png", alt: "La Kaaba à La Mecque" },
  { src: "/images/quba.png", alt: "La mosquée de Quba" },
  { src: "/images/nabawi_illustration.png", alt: "La mosquée du Prophète à Médine" },
];

// "YYYY-MM-DD" en date locale, pas UTC
const parseLocalDate = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const FormuleCard = ({ product, featured = false }: { product: ProductDTO; featured?: boolean }) => {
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

  return (
    <article
      className={cn(
        "flex flex-col rounded-xl bg-white p-4 text-black",
        featured ? "border-2 border-navy" : "border-t-[3px] border-primary"
      )}
    >
      {featured ? (
        <div className="grid aspect-[10/7] w-full grid-cols-2 grid-rows-2 gap-1 overflow-hidden rounded-lg">
          {FEATURED_IMAGES.map((image, index) => (
            <div key={image.src} className={cn("relative", index === 0 && "row-span-2")}>
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 150px, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      ) : (
        <Image
          src={product.imageUrl || "/images/placeholder.png"}
          alt={title}
          width={600}
          height={420}
          className={cn("aspect-[10/7] w-full rounded-lg object-cover", metadata?.imageClassName)}
        />
      )}
      <h2 className="mt-4 font-display text-xl font-bold leading-snug text-navy">{title}</h2>
      <div
        className="mt-3 flex-1 text-sm leading-relaxed [&_ul]:list-outside [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
        dangerouslySetInnerHTML={{ __html: product.longDescriptionHtml || "" }}
      />

      <div className="mt-6 flex flex-wrap items-baseline gap-2">
        <span className="font-display text-3xl font-bold text-primary-strong">
          {price != null ? `${price}€` : "Sur devis"}
        </span>
        {price != null && oldPrice != null && oldPrice > price && (
          <span className="text-lg text-slate-500 line-through">{oldPrice}€</span>
        )}
      </div>
      <div className="mt-2 min-h-[3.75rem] text-xs leading-relaxed text-slate-600">
        {priceData?.periodName && <p className="font-medium text-navy">Prix {priceData.periodName}</p>}
        {extraPerPersonCents > 0 && includedPeople > 0 && (
          <p>+{Math.round(extraPerPersonCents / 100)}€ par personne supplémentaire</p>
        )}
        {depositEnabled && <p>Acompte de {depositPercent} %, le reste à payer sur place.</p>}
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
        <Selector value={peopleCount} onValueChange={setPeopleCount} triggerClassName="w-full! h-11!" />
        <CheckoutButton
          productId={product.id}
          label="Réserver"
          variant="primary"
          tone="light"
          peopleCount={peopleCount || 1}
          reservationDate={selectedDate}
          disabled={!selectedDate || !peopleCount}
          className={cn(
            "mt-2 h-11 w-full rounded-lg font-semibold",
            featured && "border-navy bg-navy text-white hover:border-navy hover:bg-navy/90"
          )}
        />
      </div>
    </article>
  );
};

export default FormuleCard;
