import Link from "next/link";
import WhatsAppLink from "@/components/ui/WhatsAppLink";

export default function CheckoutCancelPage() {
  return (
    <section className="mx-auto max-w-2xl rounded-xl bg-white p-6 md:p-8">
      <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">Paiement annulé</h1>
      <p className="mt-3 leading-relaxed">Rien n&apos;a été débité. Vous pouvez réessayer quand vous voulez, ou nous écrire si quelque chose a bloqué.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/formules" className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-[15px] font-semibold text-primary-foreground hover:bg-primary/85">
          Revoir les offres
        </Link>
        <WhatsAppLink>Nous écrire sur WhatsApp</WhatsAppLink>
      </div>
    </section>
  );
}
