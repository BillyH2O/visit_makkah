"use client";
import ContactDirect from "@/components/features/contact/ContactDirect";
import ContactForm from "@/components/features/contact/ContactForm";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import MotifFrame from "@/components/ui/MotifFrame";
import { SectionTitle } from "@/components/ui/SectionTitle";

export default function Contact() {
  return (
    <div className="min-h-screen w-full font-body">
      <Navbar />
      <MotifFrame className="bg-[#F7F5F1]">
        <div className="px-5 pb-20 pt-32 md:px-16 xl:px-24">
          <div className="mx-auto flex max-w-5xl flex-col gap-10">
            <SectionTitle as="h1" label="Contact" title="Une question ? Contactez-nous" />
            <div className="grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]">
              <ContactForm />
              <ContactDirect />
            </div>
          </div>
        </div>
      </MotifFrame>
      <Footer />
    </div>
  );
}
