"use client"

import { useI18n } from "@/components/i18n/I18nProvider"
import { usePathname } from "next/navigation"
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon"
import { stripLocale } from "@/lib/i18n/config"
import { COMPANY, WHATSAPP_URL } from "@/lib/legal/company"

// Ces pages ont déjà leur lien WhatsApp : le bouton y cacherait les formulaires
const HIDDEN_ON = ["/admin", "/reservation", "/contact", "/checkout"]

/** Bouton flottant, mobile et tablette. Rond sur téléphone pour ne pas cacher les autres boutons */
export default function WhatsAppButton() {
  const { t, ltr } = useI18n()
  const pathname = stripLocale(usePathname())
  if (HIDDEN_ON.some((path) => pathname.startsWith(path))) return null

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float fixed bottom-4 end-4 z-50 flex h-14 w-14 items-center justify-center gap-3 rounded-full bg-[#25D366] font-body text-[#0B2A17] shadow-lg transition-shadow hover:shadow-xl sm:bottom-6 sm:end-6 sm:h-12 sm:w-auto sm:px-5 lg:hidden"
      aria-label={`${t("Contacter sur WhatsApp")} : ${ltr(COMPANY.phoneDisplay)}`}
    >
      <WhatsAppIcon className="h-7 w-7 shrink-0 text-white sm:h-6 sm:w-6" />
      <span className="hidden whitespace-nowrap text-sm font-semibold sm:inline">{t("Contactez-nous")}</span>
    </a>
  )
}
