"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { DatePicker } from "@/components/ui/DatePicker";
import Loader from "@/components/ui/Loader";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { navbarData } from "@/data";
import { useCheckout } from "@/hooks/useCheckout";
import { useDepositSettings } from "@/hooks/useDepositSettings";
import { useProductAvailability } from "@/hooks/useProductAvailability";
import { useProductPriceForDate } from "@/hooks/useProductPriceForDate";
import { useProductsByCategory } from "@/hooks/useProducts";
import { COMPANY, LEGAL_PATHS } from "@/lib/legal/company";
import { calculatePrice } from "@/lib/pricing";
import { MAX_PEOPLE, isTransport, needsDate } from "@/lib/reservation";

type Props = { initialProductId: string; initialDate: string; initialPeople: number };

const fieldClass =
  "h-11 w-full rounded-lg border border-slate-300 bg-white px-4 text-[15px] text-black outline-none focus:border-primary";
const selectClass = "h-11 border-slate-300 bg-white text-[15px] focus:border-primary focus:ring-0 focus:ring-offset-0";
const labelClass = "mb-1.5 block text-sm font-medium text-black";
const buttonClass =
  "h-12 w-full rounded-lg px-6 text-[15px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const parseDay = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
};

const isFutureDay = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= format(new Date(), "yyyy-MM-dd");

const ReservationForm = ({ initialProductId, initialDate, initialPeople }: Props) => {
  const offers = useProductsByCategory("OFFRE");
  const services = useProductsByCategory("SERVICE");
  const visas = useProductsByCategory("VISA");
  const groups = [
    { label: "Formules Omra", products: offers.data ?? [] },
    { label: "Services", products: services.data ?? [] },
    { label: "Visa", products: visas.data ?? [] },
  ].filter((group) => group.products.length > 0);
  const products = groups.flatMap((group) => group.products);
  const productsLoading = offers.loading || services.loading || visas.loading;

  const [productId, setProductId] = useState(initialProductId);
  const [day, setDay] = useState(isFutureDay(initialDate) ? initialDate : "");
  const [people, setPeople] = useState(
    Number.isInteger(initialPeople) && initialPeople >= 1 && initialPeople <= MAX_PEOPLE ? initialPeople : 1
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const [payTried, setPayTried] = useState(false);

  const product = products.find((p) => p.id === productId);
  const withDate = product ? needsDate(product.categoryCode) : true;
  const selectedDate = useMemo(() => (withDate && day ? parseDay(day) : undefined), [withDate, day]);

  const { data: availability } = useProductAvailability(withDate ? product?.id : undefined);
  const { data: priceData, loading: priceLoading } = useProductPriceForDate(product?.id, selectedDate);
  const { depositEnabled, depositPercent } = useDepositSettings();
  const { startCheckout, loading: paying, error: payError } = useCheckout();

  const availableDates = useMemo(() => availability?.availableDates.map(parseDay) ?? [], [availability]);
  const unavailableDates = useMemo(() => availability?.unavailableDates.map(parseDay) ?? [], [availability]);

  const metadata = product?.metadata as { includedPeople?: number | null; extraPerPersonCents?: number | null } | null | undefined;
  const includedPeople = metadata?.includedPeople ?? 0;
  const currentPrice = priceData?.productId === product?.id ? priceData : null;
  const extraCents = currentPrice?.extraPerPersonCents ?? metadata?.extraPerPersonCents ?? 0;
  const unitAmount = currentPrice?.unitAmount ?? product?.unitAmount;
  const price = calculatePrice(unitAmount != null ? unitAmount / 100 : null, people, includedPeople, extraCents);
  const withDeposit = depositEnabled && product?.categoryCode !== "VISA";
  const byVehicle = product ? isTransport(product) : false;

  // Ce qui manque aussi bien pour envoyer la demande que pour payer
  const missingChoice = () => {
    if (!product) return "Choisissez une formule.";
    if (withDate) {
      if (!day) return "Choisissez une date.";
      const listed = availability?.availableDates ?? [];
      if (availability?.unavailableDates.includes(day) || (listed.length > 0 && !listed.includes(day))) {
        return "Cette date n'est pas disponible pour cette formule. Choisissez-en une autre.";
      }
    }
    if (!accepted) return "Acceptez les CGV et la politique de confidentialité pour continuer.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPayTried(false);
    const problem = missingChoice();
    setError(problem);
    if (problem) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, date: withDate ? day : "", peopleCount: people, name, phone, email, accepted }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("Votre demande n'a pas pu être envoyée. Vérifiez vos informations ou écrivez-nous sur WhatsApp.");
    }
  };

  const handlePay = () => {
    const problem = missingChoice();
    setError(problem);
    if (problem) return;
    setPayTried(true);
    startCheckout(productId, {
      peopleCount: people,
      reservationDate: withDate ? `${day}T12:00:00.000Z` : undefined,
      customerEmail: /^\S+@\S+\.\S+$/.test(email.trim()) ? email.trim() : undefined,
    });
  };

  return (
    <main className="min-h-[60vh] w-full bg-[#E9F2FC] px-4 pb-20 pt-28 font-body md:pt-32 text-black md:px-10">
      <div className="mx-auto grid max-w-5xl items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
        <section className="rounded-xl bg-white p-5 md:p-8">
          <h1 className="font-display text-2xl font-bold text-navy md:text-3xl">Réservez votre formule</h1>

          {productsLoading ? (
            <Loader label="Chargement des formules..." />
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="formule" className={labelClass}>Formule choisie</label>
                <Select value={product ? productId : ""} onValueChange={(id) => { if (!id) return; setProductId(id); setStatus("idle"); setError(null); }}>
                  <SelectTrigger id="formule" className={selectClass}>
                    <SelectValue placeholder="Choisir une formule" />
                  </SelectTrigger>
                  <SelectContent>
                    {groups.map((group) => (
                      <SelectGroup key={group.label}>
                        <SelectLabel>{group.label}</SelectLabel>
                        {group.products.map((p) => (
                          <SelectItem key={p.id} value={p.id}>{p.detailTitle || p.name}</SelectItem>
                        ))}
                      </SelectGroup>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {withDate && (
                <div>
                  <span className={labelClass}>Date souhaitée</span>
                  <DatePicker
                    date={selectedDate}
                    onSelect={(date) => setDay(date ? format(date, "yyyy-MM-dd") : "")}
                    availableDates={availableDates}
                    unavailableDates={unavailableDates}
                    placeholder="Choisir une date"
                    className="h-11 rounded-lg border-slate-300 px-4! text-[15px]"
                  />
                </div>
              )}
              <div className={withDate ? "" : "sm:col-span-2"}>
                <label htmlFor="personnes" className={labelClass}>{byVehicle ? "Nombre de véhicules" : "Nombre de personnes"}</label>
                <Select value={String(people)} onValueChange={(count) => { if (count) setPeople(Number(count)); }}>
                  <SelectTrigger id="personnes" className={selectClass}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: MAX_PEOPLE }, (_, i) => i + 1).map((count) => (
                      <SelectItem key={count} value={String(count)}>
                        {count} {byVehicle ? "véhicule" : "personne"}{count > 1 ? "s" : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="nom" className={labelClass}>Nom complet</label>
                <input id="nom" required maxLength={200} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} />
              </div>
              <div>
                <label htmlFor="whatsapp" className={labelClass}>Numéro WhatsApp</label>
                <input id="whatsapp" type="tel" required minLength={8} maxLength={40} autoComplete="tel" placeholder="+33" value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>E-mail</label>
                <input id="email" type="email" required maxLength={200} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-sm sm:col-span-2">
                <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-navy" />
                <span>
                  J&apos;accepte les{" "}
                  <Link href={LEGAL_PATHS.cgv} target="_blank" className="text-navy underline">CGV</Link> et la{" "}
                  <Link href={LEGAL_PATHS.privacy} target="_blank" className="text-navy underline">politique de confidentialité</Link>
                </span>
              </label>

              <div className="flex flex-col gap-3 sm:col-span-2">
                {(error || (payTried && payError)) && (
                  <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error || "Le paiement n'a pas pu s'ouvrir. Réessayez ou envoyez votre demande."}
                  </p>
                )}
                {status === "sent" ? (
                  <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">
                    Votre demande est bien envoyée. Nous vous répondrons rapidement par WhatsApp ou par e-mail.
                  </p>
                ) : (
                  <button type="submit" disabled={status === "sending" || paying} className={`${buttonClass} bg-primary text-primary-foreground hover:bg-primary/85`}>
                    {status === "sending" ? "Envoi..." : "Envoyer ma demande"}
                  </button>
                )}
                {product && unitAmount != null && (
                  <button type="button" onClick={handlePay} disabled={status === "sending" || paying} className={`${buttonClass} border-2 border-navy bg-white text-navy hover:bg-navy hover:text-white`}>
                    {paying ? "Ouverture du paiement..." : "Payer directement"}
                  </button>
                )}
              </div>
            </form>
          )}
        </section>

        <aside className="rounded-xl bg-navy p-6 text-white md:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Votre choix</p>
          <h2 className="mt-3 font-display text-xl font-bold leading-snug md:text-2xl">
            {product ? product.detailTitle || product.name : "Aucune formule choisie"}
          </h2>
          {product && (
            <>
              <p className={`mt-3 font-display text-4xl font-bold text-primary ${priceLoading ? "opacity-60" : ""}`}>
                {price != null ? `${Math.round(price)}€` : "Sur devis"}
              </p>
              <div className="mt-3 space-y-1 text-sm text-white/90">
                {currentPrice?.periodName && <p>Prix {currentPrice.periodName}</p>}
                {includedPeople > 0 && <p>Groupe de 1 à {includedPeople} personnes</p>}
                {includedPeople > 0 && extraCents > 0 && <p>+{Math.round(extraCents / 100)}€ par personne supplémentaire</p>}
              </div>
              {price != null && (
                <p className="mt-5 border-t border-white/20 pt-5 text-sm leading-relaxed text-white/90">
                  {withDeposit
                    ? `Acompte de ${depositPercent} % à la réservation, le reste à payer sur place.`
                    : "Le montant total est à payer à la réservation."}{" "}
                  Le montant vous est confirmé avant tout paiement.
                </p>
              )}
            </>
          )}
          <a href={navbarData.whatsapp.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-medium underline underline-offset-4 hover:text-primary">
            Une question ? WhatsApp {COMPANY.phoneDisplay}
          </a>
        </aside>
      </div>
    </main>
  );
};

export default ReservationForm;
