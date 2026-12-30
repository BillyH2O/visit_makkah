"use client";

import Image from "next/image";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface DessinProps {
  className?: string;
  label: string;
  title: string;
  paragraph: string;
  imageSrc: string;
  imageAlt?: string;
  reverseOrder?: boolean;
}

export const Dessin = ({ className, label, title, paragraph, imageSrc, imageAlt = "", reverseOrder = false }: DessinProps) => {
  const { t, html } = useI18n();
  return (
  <section className={cn("w-full px-5 py-14 font-body text-black md:px-16 md:py-20 xl:px-24", className)}>
    <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <Badge label={label} />
        <h2 className="mt-5 font-display text-3xl font-bold text-ink md:text-[2.5rem]">{t(title)}</h2>
        <div
          className="mt-4 text-base leading-relaxed [&_li]:mt-1.5 [&_p+p]:mt-4 [&_ul]:mt-3 [&_ul]:list-outside [&_ul]:list-disc [&_ul]:ps-5 [&_ul+p]:mt-4"
          dangerouslySetInnerHTML={{ __html: html(paragraph) }}
        />
      </div>
      <Image
        src={imageSrc}
        alt={t(imageAlt)}
        width={1000}
        height={1000}
        sizes="(min-width: 1024px) 520px, 90vw"
        className={cn("mx-auto h-auto w-full max-w-[520px]", reverseOrder && "lg:order-first")}
      />
    </div>
  </section>
  );
};
