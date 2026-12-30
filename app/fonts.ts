import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic, Inter, Lexend, Montserrat } from 'next/font/google'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

// Chargée seulement sur les pages en arabe : les autres polices du site n'ont pas ces lettres
const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});

export const fontVariables = [geistSans, geistMono, lexend, inter, montserrat, arabic].map((font) => font.variable).join(" ");
