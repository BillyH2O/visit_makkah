"use client";
import { Navbar } from "@/components/layout/navbar";
import QRContact from "@/components/features/contact/QRContact";
import ContactForm from "@/components/features/contact/ContactForm";
import { Footer } from "@/components/layout/footer";
import MotifFrame from "@/components/ui/MotifFrame";

export default function Contact() {
  return (
    <div className="relative min-h-screen w-full font-sans dark:bg-black">
      <Navbar />

      <MotifFrame>
        <ContactForm />
        <QRContact imageSrc="/images/qrcode3.png" />
      </MotifFrame>
      <div className="w-full bg-black"><Footer /></div>
    </div>
  )
}


