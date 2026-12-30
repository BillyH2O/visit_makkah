import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import MotifFrame from "@/components/ui/MotifFrame";
import { getI18n } from "@/lib/i18n/server";

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { t } = await getI18n(params);
  return { title: t("Paiement"), robots: { index: false, follow: true } };
}

export default function CheckoutLayout({ children }: Props) {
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
