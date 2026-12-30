"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon"

const WHATSAPP_NUMBER = "+966 54 731 9133"
const WHATSAPP_URL = "https://wa.me/966547319133"

export default function WhatsAppButton() {
  if (usePathname().startsWith("/admin")) return null

  return (
    <Link
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float fixed bottom-6 right-6 z-50 flex lg:hidden items-center gap-3 bg-[#25D366] rounded-full font-body text-[#0B2A17] shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group px-5 py-3"
      aria-label={`Contacter sur WhatsApp : ${WHATSAPP_NUMBER}`}
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0 text-white" />
      <span className="whitespace-nowrap text-sm font-semibold">Contactez-nous</span>
      <span className="sr-only">WhatsApp</span>
    </Link>
  )
}

