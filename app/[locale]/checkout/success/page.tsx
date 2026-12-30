import Link from "@/components/i18n/Link";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import { getI18n } from "@/lib/i18n/server";
import type { I18n } from "@/lib/i18n/translate";
import { getCheckoutSummary, type CheckoutSummary } from "@/server/services/checkout";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ session_id?: string | string[] }> };

const nextSteps = (category: string | null) => {
  if (category === "SADAQA") return ["Vous recevez un e-mail de confirmation.", "Notre équipe s'occupe de votre sadaqa sur place."];
  if (category === "VISA") return ["Vous recevez un e-mail de confirmation.", "Vous nous envoyez vos documents.", "Nous préparons votre dossier et revenons vers vous."];
  return ["Vous recevez un e-mail de confirmation.", "Nous vous contactons pour préparer votre venue.", "Votre guide vous retrouve sur place à la date prévue."];
};

const Recap = ({ order, i18n: { t, price, date } }: { order: CheckoutSummary; i18n: I18n }) => {
  const rows: [string, string][] = [
    ["Commande", order.number],
    ...(order.date
      ? [["Date", date(order.date, { dateStyle: "long", timeZone: "Europe/Paris" })] as [string, string]]
      : []),
    ...(order.people ? [[order.unit, String(order.people)] as [string, string]] : []),
    ...(order.remainingCents > 0 ? [["Reste à payer sur place", price(order.remainingCents)] as [string, string]] : []),
  ];
  return (
    <aside className="rounded-xl bg-ink p-6 text-white md:p-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">{t("Votre commande")}</p>
      <h2 className="mt-3 font-display text-xl font-bold leading-snug md:text-2xl">{t(order.product)}</h2>
      <p className="mt-3 font-display text-4xl font-bold text-primary">{price(order.paidCents)}</p>
      <p className="mt-1 text-sm text-white/90">{t(order.paid ? "payés en ligne" : "paiement en cours de vérification")}</p>
      <dl className="mt-5 space-y-2 border-t border-white/20 pt-5 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-white/80">{t(label)}</dt>
            <dd className="text-end font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
};

export default async function CheckoutSuccessPage({ params, searchParams }: Props) {
  const i18n = await getI18n(params);
  const { t } = i18n;
  const { session_id } = await searchParams;
  const order = typeof session_id === "string" ? await getCheckoutSummary(session_id, i18n.locale) : null;

  return (
    <div className={order ? "grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]" : "mx-auto max-w-2xl"}>
      <section className="rounded-xl bg-white p-6 md:p-8">
        <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">
          {t(order?.paid ? "Merci, votre paiement est confirmé" : "Merci pour votre commande")}
        </h1>
        {order ? (
          <>
            <h2 className="mt-6 font-semibold">{t("Et maintenant ?")}</h2>
            <ol className="mt-3 space-y-3">
              {nextSteps(order.category).map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">{index + 1}</span>
                  <span className="pt-0.5">{t(step)}</span>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p className="mt-3 leading-relaxed">
            {t("Si votre paiement est passé, vous recevez un e-mail de confirmation. Vous ne le voyez pas ? Écrivez-nous, nous vérifions tout de suite.")}
          </p>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {order?.category === "VISA" && (
            <Link href="/visa#visa-documents" className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-[15px] font-semibold text-primary-foreground hover:bg-primary/85">
              {t("Envoyer mes documents")}
            </Link>
          )}
          <WhatsAppLink message={order ? t("Salam, je vous écris au sujet de ma commande {number}.", { number: order.number }) : undefined}>
            {t("Nous écrire sur WhatsApp")}
          </WhatsAppLink>
          <Link href="/" className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-ink px-6 text-[15px] font-semibold text-ink hover:bg-ink hover:text-white">
            {t("Retour à l'accueil")}
          </Link>
        </div>
      </section>
      {order && <Recap order={order} i18n={i18n} />}
    </div>
  );
}
