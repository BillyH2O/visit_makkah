import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "../fonts";
import I18nProvider from "@/components/i18n/I18nProvider";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import MetaTags from "@/components/layout/MetaTags";
import CatalogProvider from "@/components/layout/CatalogProvider";
import { CookieBanner } from "@/components/legal/CookieBanner";
import { GoogleTagManager } from "@/components/legal/GoogleTagManager";
import { LOCALES } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";
import { clientMessages, getI18n } from "@/lib/i18n/server";
import { getCatalog } from "@/server/services/catalog";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

function getBaseUrl() {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, '')
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }
  return 'http://localhost:3000'
}

const baseUrl = getBaseUrl()

const siteMetadata: Metadata = {
  metadataBase: new URL(baseUrl),
  keywords: [
    "VisitMakkah",
    "hajj",
    "omra",
    "Makkah",
    "makka",
    "agence Hajj Paris",
    "agence Omra Paris",
    "Hajj France",
    "Omra France",
    "Omra depuis Paris",
    "pèlerinage La Mecque Paris",
    "agence Omra France",
    "voyage Omra Paris",
    "Hajj La Mecque France",
  ],
  authors: [{ name: "VisitMakkah" }],
  creator: "VisitMakkah",
  publisher: "VisitMakkah",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/images/logo_icon.png", sizes: "any" },
    ],
    shortcut: "/images/logo_icon.png",
    apple: [
      { url: "/images/logo_icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  twitter: {
    card: "summary_large_image",
    images: [`${baseUrl}/images/og_logo.png`],
    creator: "@visitmakkah",
  },
  category: "Travel",
  classification: "Travel & Tourism",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0B0B0B" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0B" },
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "VisitMakkah",
  },
  other: {
    "contact:email": "visitmakkah@visit-makkah.fr",
    "contact:phone_number": "+966 54 731 9133",
    "geo.region": "FR-75",
    "geo.placename": "Paris",
    "geo.position": "48.8566;2.3522",
    "ICBM": "48.8566, 2.3522",
    "mobile-web-app-capable": "yes",
    "msapplication-TileColor": "#0B0B0B",
    "google-site-verification": "1XkgTaFIhuamOMoRTA8Ez_JpXGk6_ZZCrih5Eo0hHo8",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i18n = await getI18n(params);
  const title = "Visit Makkah | Omra privée et accompagnement sur mesure";
  const home = pageMetadata(i18n, {
    path: "/",
    title,
    description: "VisitMakkah est une agence spécialisée dans l'organisation du Hajj et de la Omra depuis Paris et toute la France. Nous proposons des services personnalisés, des guides expérimentés, des transferts de qualité et un accompagnement complet pour un pèlerinage serein à La Mecque.",
  });
  return {
    ...siteMetadata,
    ...home,
    keywords: i18n.locale === "fr" ? siteMetadata.keywords : undefined,
    title: { default: i18n.t(title), template: "%s | VisitMakkah" },
    twitter: { ...siteMetadata.twitter, ...home.twitter },
  };
}

// Filet de sécurité : l'administration rafraîchit le catalogue tout de suite
export const revalidate = 300;

export default async function RootLayout({ children, params }: Props) {
  const { locale, dir } = await getI18n(params);
  const catalog = await getCatalog(locale).catch((error) => {
    console.error("[catalog] error:", error);
    return null;
  });

  return (
    <html lang={locale} dir={dir} className="scroll-smooth overflow-x-hidden">
      <body className={`${fontVariables} antialiased overflow-x-clip`}>
        <MetaTags />
        <I18nProvider locale={locale} messages={clientMessages[locale]}>
          <CatalogProvider catalog={catalog}>{children}</CatalogProvider>
          <CookieBanner />
          <GoogleTagManager />
          <WhatsAppButton />
        </I18nProvider>
      </body>
    </html>
  );
}
