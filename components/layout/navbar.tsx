"use client";

import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navbarData } from "@/data";

const Logo = () => (
  <Image
    src={navbarData.logo.src}
    alt={navbarData.logo.alt}
    width={navbarData.logo.width}
    height={navbarData.logo.height}
    className="h-12 w-auto"
    priority
  />
);

const WhatsAppLink = ({ className = "" }: { className?: string }) => (
  <a
    href={navbarData.whatsapp.href}
    target="_blank"
    rel="noopener noreferrer"
    className={`h-11 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 text-[15px] font-medium text-[#0B2A17] transition-colors hover:bg-[#1FBF5B] ${className}`}
  >
    <WhatsAppIcon className="h-5 w-5 text-white" />
    {navbarData.whatsapp.label}
  </a>
);

export const Navbar = () => (
  <header className="fixed left-0 right-0 top-0 z-50 h-20 w-full bg-white px-4 font-body shadow-sm md:px-10">
    <nav className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6">
      <Link href={navbarData.logo.href} className="shrink-0">
        <Logo />
      </Link>

      <ul className="hidden items-center gap-4 lg:flex xl:gap-7">
        {navbarData.menuItems.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-[15px] font-medium text-black transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <WhatsAppLink className="hidden lg:inline-flex" />

      <Sheet>
        <SheetTrigger asChild className="lg:hidden">
          <Button variant="outline" size="icon" aria-label="Ouvrir le menu">
            <MenuIcon className="h-4 w-4" />
          </Button>
        </SheetTrigger>
        <SheetContent side="top" className="max-h-screen overflow-auto font-body">
          <SheetHeader>
            <SheetTitle>
              <Logo />
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-6 p-4">
            {navbarData.menuItems.map((item) => (
              <SheetClose asChild key={item.label}>
                <Link href={item.href} className="font-medium text-black">
                  {item.label}
                </Link>
              </SheetClose>
            ))}
            <WhatsAppLink className="flex w-full" />
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  </header>
);
