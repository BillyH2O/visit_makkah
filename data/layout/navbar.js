import { SERVICE_TYPES, serviceHref } from "@/lib/services";

const menuItems = [
  { label: "Omra", href: "/formules" },
  ...SERVICE_TYPES.map(({ value, label }) => ({ label, href: serviceHref(value) })),
  { label: "Sadaqa", href: "/sadaqa" },
  { label: "Visa", href: "/visa" },
  { label: "Contact", href: "/contact" },
];

export const navbarData = {
  logo: {
    src: "/images/logo.png",
    alt: "VisitMakkah – Guide Omra",
    width: 339,
    height: 110,
    href: "/",
  },
  menuItems,
  whatsapp: {
    label: "WhatsApp",
    href: "https://wa.me/966547319133",
  },
};
