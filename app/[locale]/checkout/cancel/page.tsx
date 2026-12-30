import Link from "@/components/i18n/Link";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import { getI18n } from "@/lib/i18n/server";

export default async function CheckoutCancelPage({ params }: { params: Promise<{ locale: string }> }) {
  const { t } = await getI18n(params);
  return (
    <section className="mx-auto max-w-2xl rounded-xl bg-white p-6 md:p-8">
      <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">{t("Paiement annulé")}</h1>
      <p className="mt-3 leading-relaxed">{t("Rien n'a été débité. Vous pouvez réessayer quand vous voulez, ou nous écrire si quelque chose a bloqué.")}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/formules" className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-[15px] font-semibold text-primary-foreground hover:bg-primary/85">
          {t("Revoir les offres")}
        </Link>
        <WhatsAppLink>{t("Nous écrire sur WhatsApp")}</WhatsAppLink>
      </div>
    </section>
  );
}
