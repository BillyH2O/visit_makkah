"use client";

import Image from "next/image";
import { useI18n } from "@/components/i18n/I18nProvider";
import Link from "@/components/i18n/Link";
import SocialLinks from "@/components/ui/SocialLinks";
import { cn } from "@/lib/utils";
import { footerData } from "@/data";

const linkClass = "text-white/90 transition-colors hover:text-primary";

export function Footer({ className, ...props }: React.ComponentProps<"footer">) {
  const { t, ltr } = useI18n();
  return (
    <footer
      className={cn("relative z-10 w-full bg-ink px-4 font-body text-white md:px-10", className)}
      {...props}
    >
      <div className="mx-auto max-w-7xl pt-16 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.35fr_repeat(5,1fr)]">
          <div className="col-span-2 flex flex-col items-center gap-4 text-center md:col-span-3 lg:col-span-1 lg:items-start lg:text-start">
            <Link href="/">
              <Image
                src="/images/logo_footer.png"
                alt="VisitMakkah – Guide Omra"
                width={480}
                height={432}
                className="h-auto w-44"
              />
            </Link>
            <p className="max-w-[200px] text-sm leading-relaxed text-white/90">{t(footerData.description)}</p>
            <SocialLinks />
          </div>

          {footerData.linkGroups.map((group) => (
            <div key={group.label}>
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-primary">
                {t(group.label)}
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-snug">
                {group.links.map((link) => (
                  <li key={link.title} className="wrap-break-word">
                    {link.href.startsWith("/") ? (
                      <Link href={link.href} className={linkClass}>{t(link.title)}</Link>
                    ) : (
                      <a href={link.href} className={linkClass}>{ltr(link.title)}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/20 pb-24 pt-8 text-sm text-white/80 sm:pb-10">
          © {new Date().getFullYear()} Visit Makkah. {t("Tous droits réservés.")}
        </div>
      </div>
    </footer>
  );
}
