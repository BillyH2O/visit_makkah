"use client";

import Image from "next/image";
import { useI18n } from "@/components/i18n/I18nProvider";
import SocialLinks from "@/components/ui/SocialLinks";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import { COMPANY } from "@/lib/legal/company";

const ContactDirect = () => {
  const { t, ltr } = useI18n();
  return (
  <aside className="rounded-xl bg-ink p-6 text-white md:p-8">
    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{t("Contact direct")}</p>
    <div className="mt-4 flex items-center gap-4">
      <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]">
        <WhatsAppIcon className="h-12 w-12 text-white" />
      </span>
      <div>
        <h2 className="font-display text-xl font-bold leading-snug md:text-2xl">{t("Parlez-nous sur WhatsApp")}</h2>
        <p className="mt-1 text-sm text-white/90">{ltr(COMPANY.phoneDisplay)}</p>
      </div>
    </div>
    <WhatsAppLink className="mt-5 w-full">{t("Ouvrir WhatsApp")}</WhatsAppLink>

    {/* Sur téléphone, on ne peut pas scanner son propre écran : le bouton suffit */}
    <div className="mt-5 hidden items-center gap-4 lg:flex">
      <div className="shrink-0 overflow-hidden rounded-lg bg-white p-2">
        <div className="relative h-32 w-32 overflow-hidden">
          <Image src="/images/qrcode_whatsapp.png" alt={t("QR code WhatsApp de Visit Makkah")} fill sizes="128px" className="object-contain" />
        </div>
      </div>
      <p className="text-sm leading-relaxed text-white/90">{t("Ou scannez ce code avec votre téléphone.")}</p>
    </div>

    <div className="mt-6 border-t border-white/20 pt-6 text-sm">
      <p className="text-white/80">{t("E-mail")}</p>
      <a href={`mailto:${COMPANY.email}`} className="mt-1 inline-block break-all font-medium underline underline-offset-4">{COMPANY.email}</a>
      <p className="mt-5 text-white/80">{t("Nos réseaux")}</p>
      <SocialLinks className="mt-3" />
    </div>
  </aside>
  );
};

export default ContactDirect;
