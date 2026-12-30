"use client";

import { useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { useTestimonials, type TestimonialItem } from "@/hooks/useTestimonials";
import { cn } from "@/lib/utils";

const STEP = 9;
const LONG_TEXT = 260;

const AvisCard = ({ text, name }: TestimonialItem) => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const isLong = text.length > LONG_TEXT;
  return (
    <figure data-open={open || undefined} className="flex h-full flex-col rounded-xl border border-stone-200 bg-white p-5">
      <span aria-hidden className="h-6 font-display text-5xl font-bold leading-none text-primary">“</span>
      <blockquote className={cn("mt-3 whitespace-pre-line text-[15px] leading-relaxed text-black", isLong && !open && "line-clamp-6")}>
        {text.replace(/\n{2,}/g, "\n").trim()}
      </blockquote>
      {isLong && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-2 cursor-pointer self-start text-sm font-semibold text-ink underline underline-offset-4"
        >
          {t(open ? "Réduire" : "Lire la suite")}
          <span className="sr-only">{` ${t("de l'avis de {name}", { name })}`}</span>
        </button>
      )}
      <figcaption className="mt-auto pt-4 font-semibold text-ink"><bdi>{name}</bdi></figcaption>
    </figure>
  );
};

const AvisList = () => {
  const { locale, t } = useI18n();
  const { data: items } = useTestimonials();
  const [shown, setShown] = useState(STEP);
  return (
    <>
      {locale !== "fr" && <p className="-mt-4 text-center text-sm text-stone-600">{t("Avis traduits du français.")}</p>}
      <ul className="grid gap-5 has-data-open:items-start md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          // Tous les avis restent dans la page pour Google, les suivants sont juste cachés
          <li key={item.id} hidden={index >= shown}>
            <AvisCard {...item} />
          </li>
        ))}
      </ul>
      {shown < items.length && (
        <button
          type="button"
          onClick={() => setShown(shown + STEP)}
          className="mx-auto flex h-12 cursor-pointer items-center rounded-lg border-2 border-ink bg-white px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
        >
          {t("Voir plus d'avis")} ({items.length - shown})
        </button>
      )}
    </>
  );
};

export default AvisList;
