"use client";

import { useState } from "react";
import Link from "next/link";
import Counter from "@/components/ui/Counter";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCheckout } from "@/hooks/useCheckout";
import { LEGAL_PATHS } from "@/lib/legal/company";
import { DEDICATIONS, MAX_SADAQA_QUANTITY, type Dedication } from "@/lib/sadaqa";

type Props = { productId: string; unitAmount: number; quantityLabel: string; forOthersOnly?: boolean; infoLabel?: string };

const fieldClass =
  "h-11 w-full rounded-lg border border-slate-300 bg-white px-4 text-[15px] text-black outline-none focus:border-primary";
const labelClass = "mb-1.5 block text-sm font-medium text-black";

const SadaqaOrderForm = ({ productId, unitAmount, quantityLabel, forOthersOnly = false, infoLabel }: Props) => {
  const dedications = DEDICATIONS.filter((d) => !forOthersOnly || d.value !== "self");
  const [quantity, setQuantity] = useState(1);
  const [dedication, setDedication] = useState<Dedication>(dedications[0].value);
  const [beneficiary, setBeneficiary] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [accepted, setAccepted] = useState(false);
  const { startCheckout, loading, error } = useCheckout();

  const total = ((unitAmount * quantity) / 100).toLocaleString("fr-FR", { maximumFractionDigits: 2 });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    startCheckout(productId, { peopleCount: quantity, sadaqa: { dedication, beneficiary, name, phone } });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-xl bg-white p-5 md:p-8">
      <h2 className="font-display text-2xl font-bold text-navy">Commander</h2>

      <div role="group" aria-label={quantityLabel}>
        <span className={labelClass}>{quantityLabel}</span>
        <Counter
          value={quantity}
          onValueChange={setQuantity}
          max={MAX_SADAQA_QUANTITY}
          triggerClassName="h-11 w-full rounded-lg border-slate-300 bg-white px-3 text-[15px]"
        />
      </div>

      <div>
        <label htmlFor="dedicace" className={labelClass}>Je dédie cette sadaqa à</label>
        <Select value={dedication} onValueChange={(value) => { if (value) setDedication(value as Dedication); }}>
          <SelectTrigger id="dedicace" className="h-11 border-slate-300 bg-white text-[15px] focus:border-primary focus:ring-0 focus:ring-offset-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {dedications.map((d) => (
              <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {dedication !== "self" && (
        <div>
          <label htmlFor="beneficiaire" className={labelClass}>Nom de cette personne</label>
          <input id="beneficiaire" required maxLength={200} value={beneficiary} onChange={(e) => setBeneficiary(e.target.value)} className={fieldClass} />
        </div>
      )}

      <div>
        <label htmlFor="nom" className={labelClass}>Votre nom</label>
        <input id="nom" required maxLength={200} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="whatsapp" className={labelClass}>Votre numéro WhatsApp</label>
        <input id="whatsapp" type="tel" required minLength={8} maxLength={40} autoComplete="tel" placeholder="+33" value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} />
      </div>

      <div className="border-t border-slate-200 pt-4">
        <p className="flex items-center justify-between gap-4">
          <span className="text-sm font-medium">Total</span>
          <span aria-live="polite" className="font-display text-3xl font-bold text-primary">{total} €</span>
        </p>
        {infoLabel && <p className="mt-2 text-sm text-slate-600">{infoLabel}</p>}
      </div>

      <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm">
        <input type="checkbox" required checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="h-4 w-4 shrink-0 accent-navy" />
        <span>
          J&apos;accepte les <Link href={LEGAL_PATHS.cgv} target="_blank" className="text-navy underline">CGV</Link>
        </span>
      </label>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          Le paiement n&apos;a pas pu s&apos;ouvrir. Réessayez ou écrivez-nous sur WhatsApp.
        </p>
      )}
      <button type="submit" disabled={loading} className="h-12 w-full rounded-lg bg-primary px-6 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/85 disabled:cursor-not-allowed disabled:opacity-60">
        {loading ? "Ouverture du paiement..." : "Offrir ma sadaqa"}
      </button>
    </form>
  );
};

export default SadaqaOrderForm;
