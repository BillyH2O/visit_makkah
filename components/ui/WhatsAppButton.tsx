"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon"
import { COMPANY, WHATSAPP_URL } from "@/lib/legal/company"

// Ces pages ont déjà leur lien WhatsApp : le bouton y cacherait les formulaires
const HIDDEN_ON = ["/admin", "/reservation", "/contact", "/checkout"]

/** Bouton flottant, mobile et tablette. Rond sur téléphone pour ne pas cacher les autres boutons */
export default function WhatsAppButton() {
  const pathname = usePathname()
  if (HIDDEN_ON.some((path) => pathname.startsWith(path))) return null

  return (
    <Link
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center gap-3 rounded-full bg-[#25D366] font-body text-[#0B2A17] shadow-lg transition-shadow hover:shadow-xl sm:bottom-6 sm:right-6 sm:h-12 sm:w-auto sm:px-5 lg:hidden"
      aria-label={`Contacter sur WhatsApp : ${COMPANY.phoneDisplay}`}
    >
      <WhatsAppIcon className="h-7 w-7 shrink-0 text-white sm:h-6 sm:w-6" />
      <span className="hidden whitespace-nowrap text-sm font-semibold sm:inline">Contactez-nous</span>
    </Link>
  )
}
