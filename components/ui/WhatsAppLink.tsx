import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WHATSAPP_URL } from "@/lib/legal/company";
import { cn } from "@/lib/utils";

/** Grand bouton vert WhatsApp, avec un message déjà écrit si besoin */
const WhatsAppLink = ({ children, message, className }: { children: ReactNode; message?: string; className?: string }) => (
  <a
    href={message ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}` : WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      "inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-[#25D366] px-6 font-body text-[15px] font-semibold text-[#0B2A17] transition-colors hover:bg-[#1FBF5B]",
      className
    )}
  >
    <WhatsAppIcon className="h-5 w-5 shrink-0 text-white" />
    {children}
  </a>
);

export default WhatsAppLink;
