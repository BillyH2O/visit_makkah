import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { footerData } from "@/data";

const TIKTOK_PATH =
  "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z";

const socialIcons: Record<string, React.ReactNode> = {
  InstagramIcon: (
    <svg className="size-7" viewBox="0 0 24 24" fill="none" strokeWidth="2" aria-hidden>
      <defs>
        <linearGradient id="footer-instagram" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEDA75" />
          <stop offset=".35" stopColor="#F1662A" />
          <stop offset=".65" stopColor="#D62976" />
          <stop offset="1" stopColor="#6A4BDB" />
        </linearGradient>
      </defs>
      <g stroke="url(#footer-instagram)">
        <rect x="2" y="2" width="20" height="20" rx="5.5" />
        <circle cx="12" cy="12" r="4.5" />
      </g>
      <circle cx="17.5" cy="6.5" r="1.3" fill="#D62976" />
    </svg>
  ),
  TiktokIcon: (
    <svg className="size-7" viewBox="0 0 24 24" aria-hidden>
      <path d={TIKTOK_PATH} fill="#25F4EE" transform="translate(-.8 -.6)" />
      <path d={TIKTOK_PATH} fill="#FE2C55" transform="translate(.8 .6)" />
      <path d={TIKTOK_PATH} fill="#fff" />
    </svg>
  ),
  SnapchatIcon: (
    <span className="flex size-7 items-center justify-center rounded-md bg-[#FFFC00]">
      <Image src="/images/snap.png" alt="" width={20} height={20} className="size-5" />
    </span>
  ),
  FacebookIcon: (
    <svg className="size-7" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="12" fill="#0866FF" />
      <path
        fill="#fff"
        d="M16.67 15.47 17.2 12h-3.33V9.75c0-.95.47-1.87 1.96-1.87h1.51V4.93s-1.37-.24-2.69-.24c-2.74 0-4.53 1.66-4.53 4.67V12H7.08v3.47h3.04v8.38a12.1 12.1 0 0 0 3.75 0v-8.38z"
      />
    </svg>
  ),
};

const linkClass = "text-white/90 transition-colors hover:text-primary";

export function Footer({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      className={cn("relative z-10 w-full bg-[#0B0B0B] px-4 font-body text-white md:px-10", className)}
      {...props}
    >
      <div className="mx-auto max-w-7xl pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.35fr_repeat(5,1fr)]">
          <div className="col-span-2 flex flex-col items-center gap-4 text-center md:col-span-3 lg:col-span-1 lg:items-start lg:text-left">
            <Link href="/">
              <Image
                src="/images/logo_footer.png"
                alt="VisitMakkah – Guide Omra"
                width={480}
                height={432}
                className="h-auto w-44"
              />
            </Link>
            <p className="max-w-[200px] text-sm leading-relaxed text-white/90">{footerData.description}</p>
            <div className="flex items-center gap-4">
              {footerData.socialLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.title}
                  className="transition-opacity hover:opacity-80"
                >
                  {socialIcons[link.icon]}
                </a>
              ))}
            </div>
          </div>

          {footerData.linkGroups.map((group) => (
            <div key={group.label}>
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-primary">
                {group.label}
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-snug">
                {group.links.map((link) => (
                  <li key={link.title} className="wrap-break-word">
                    {link.href.startsWith("/") ? (
                      <Link href={link.href} className={linkClass}>{link.title}</Link>
                    ) : (
                      <a href={link.href} className={linkClass}>{link.title}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/20 pb-24 pt-8 text-sm text-white/80 sm:pb-10">
          © {new Date().getFullYear()} Visit Makkah. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
