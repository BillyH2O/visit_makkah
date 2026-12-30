import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import MotifFrame from "@/components/ui/MotifFrame";

export const metadata: Metadata = { title: "Paiement", robots: { index: false, follow: true } };

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <MotifFrame className="bg-[#F7F5F1]">
        <main className="mx-auto w-full max-w-5xl px-5 pb-20 pt-32 font-body text-black md:px-16 xl:px-0">{children}</main>
      </MotifFrame>
      <Footer />
    </>
  );
}
