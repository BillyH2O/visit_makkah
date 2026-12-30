import Image from "next/image";
import { footerData } from "@/data";
import { cn } from "@/lib/utils";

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

/** Icônes des réseaux, sur fond noir */
const SocialLinks = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-4", className)}>
    {footerData.socialLinks.map((link) => (
      <a key={link.title} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.title} className="transition-opacity hover:opacity-80">
        {socialIcons[link.icon]}
      </a>
    ))}
  </div>
);

export default SocialLinks;
