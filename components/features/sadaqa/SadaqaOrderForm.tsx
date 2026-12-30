"use client";

import { useState } from "react";
import Link from "@/components/i18n/Link";
import { useI18n } from "@/components/i18n/I18nProvider";
import { rich } from "@/components/i18n/rich";
import Counter from "@/components/ui/Counter";
import { useCheckout } from "@/hooks/useCheckout";
import { navbarData } from "@/data";
import { fieldClass, labelClass } from "@/lib/form-styles";
import { COMPANY, LEGAL_PATHS } from "@/lib/legal/company";
import { cn } from "@/lib/utils";
import { DEDICATIONS, MAX_SADAQA_QUANTITY, type Dedication } from "@/lib/sadaqa";

type Props = {
  productId: string;
  title: string;
  unitAmount: number;
  unit?: string;
  quantityLabel: string;
  forOthersOnly?: boolean;
  infoLabel?: string;
  contains?: { count: number; label: string };
};

const QUICK_QUANTITIES = [1, 3, 5, 10];


const SadaqaOrderForm = ({ productId, title, unitAmount, unit, quantityLabel, forOthersOnly = false, infoLabel, contains }: Props) => {
  const { t, price, number, ltr } = useI18n();
  const dedications = DEDICATIONS.filter((d) => !forOthersOnly || d.value !== "self");
  const [quantity, setQuantity] = useState(1);
  const [dedication, setDedication] = useState<Dedication>(dedications[0].value);
  const [beneficiary, setBeneficiary] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [accepted, setAccepted] = useState(false);
  const { startCheckout, loading, error } = useCheckout();

  const total = price(unitAmount * quantity);
  const choice = dedications.find((d) => d.value === dedication);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    startCheckout(productId, { peopleCount: quantity, sadaqa: { dedication, beneficiary, name, phone } });
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-xl bg-white p-5 md:p-8">
      <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{t("Offrez votre sadaqa")}</h2>

      <div role="group" aria-label={t(quantityLabel)}>
        <span className={labelClass}>{t(quantityLabel)}</span>
        <Counter
          value={quantity}
          onValueChange={setQuantity}
          max={MAX_SADAQA_QUANTITY}
          triggerClassName="h-11 w-full rounded-lg border-stone-300 bg-white px-3 text-[15px]"
        />
        <div className="mt-2 grid grid-cols-4 gap-2">
          {QUICK_QUANTITIES.map((count) => (
            <button
              key={count}
              type="button"
              aria-pressed={quantity === count}
              onClick={() => setQuantity(count)}
              className={cn(
                "h-10 cursor-pointer rounded-lg border text-sm font-medium transition-colors",
                quantity === count ? "border-ink bg-ink text-white" : "border-stone-300 hover:border-ink"
              )}
            >
              {count}
            </button>
          ))}
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>{t("Je dédie cette sadaqa à")}</legend>
        <div className={cn("grid gap-2", dedications.length === 2 ? "grid-cols-2" : "grid-cols-3")}>
          {dedications.map((d) => (
            <label
              key={d.value}
              className={cn(
                "flex min-h-14 cursor-pointer items-center justify-center rounded-lg border px-2 py-2 text-center text-sm font-medium leading-tight transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary",
                dedication === d.value ? "border-ink bg-ink text-white" : "border-stone-300 hover:border-ink"
              )}
            >
              <input type="radio" name="dedicace" value={d.value} checked={dedication === d.value} onChange={() => setDedication(d.value)} className="sr-only" />
              {t(d.label)}
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-stone-600">{choice && t(choice.hint)}</p>
      </fieldset>

      {dedication !== "self" && (
        <div>
          <label htmlFor="beneficiaire" className={labelClass}>{t("Nom de cette personne")}</label>
          <input id="beneficiaire" required maxLength={200} value={beneficiary} onChange={(e) => setBeneficiary(e.target.value)} className={fieldClass} />
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="nom" className={labelClass}>{t("Votre nom")}</label>
        <input id="nom" required maxLength={200} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="whatsapp" className={labelClass}>{t("Votre WhatsApp")}</label>
        <input id="whatsapp" type="tel" required minLength={8} maxLength={40} autoComplete="tel" placeholder="+33 6 12 34 56 78" value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} />
      </div>
      </div>

      <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm">
        <input type="checkbox" required checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="h-4 w-4 shrink-0 accent-ink" />
        <span>
          {rich(t("J'accepte les {cgv}"), {
            cgv: <Link href={LEGAL_PATHS.cgv} target="_blank" className="text-ink underline">{t("CGV")}</Link>,
          })}
        </span>
      </label>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {t("Le paiement n'a pas pu s'ouvrir. Réessayez ou écrivez-nous sur WhatsApp.")}
        </p>
      )}
      <button type="submit" disabled={loading} className="h-12 w-full rounded-lg bg-primary px-6 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/85 disabled:cursor-not-allowed disabled:opacity-60">
        {loading ? t("Ouverture du paiement...") : `${t("Offrir ma sadaqa")} · ${total}`}
      </button>
      <p className="text-center text-xs text-stone-600">{t("Paiement par carte, sécurisé par Stripe.")}</p>
    </form>

    <aside className="rounded-xl bg-ink p-6 text-white md:p-8 lg:sticky lg:top-24">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">{t("Votre sadaqa")}</p>
      <h2 className="mt-3 font-display text-xl font-bold leading-snug md:text-2xl">{t(title)}</h2>
      <div aria-live="polite">
        <p className="mt-3 font-display text-4xl font-bold text-primary">{total}</p>
        <div className="mt-3 space-y-1 text-sm text-white/90">
          <p>{quantity} × {price(unitAmount)}{unit && ` ${t(unit)}`}</p>
          {contains && <p>{t("Soit {count}", { count: number(contains.count * quantity) })} {t(contains.label)}</p>}
          <p>
            {t("Pour")} : {dedication === "self" ? t("moi-même") : beneficiary.trim() || (choice && t(choice.label).toLowerCase())}
          </p>
        </div>
      </div>
      <p className="mt-5 border-t border-white/20 pt-5 text-sm leading-relaxed text-white/90">
        {t(infoLabel || "Le montant total est à payer en ligne.")}
      </p>
      <a href={navbarData.whatsapp.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-medium underline underline-offset-4 hover:text-primary">
        {t("Une question ? WhatsApp")} {ltr(COMPANY.phoneDisplay)}
      </a>
    </aside>
    </div>
  );
};

export default SadaqaOrderForm;
