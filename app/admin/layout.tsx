import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "../fonts";

export const metadata: Metadata = {
  title: "Administration | Visit Makkah",
  robots: { index: false, follow: false },
  icons: { icon: "/images/logo_icon.png" },
};

/** L'administration reste en français, à part des pages publiques */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth overflow-x-hidden">
      <body className={`${fontVariables} antialiased overflow-x-clip`}>{children}</body>
    </html>
  );
}
