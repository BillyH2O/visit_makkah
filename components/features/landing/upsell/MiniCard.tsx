"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface MiniCardProps {
  imageSrc: string;
  title: string;
  href?: string;
  onClick?: () => void;
}

const getHrefFromTitle = (title: string): string => {
  const normalizedTitle = title.toLowerCase().trim();
  if (normalizedTitle.includes('Omra')) return '/formules';
  if (normalizedTitle.includes('Médine')) return '/formules';
  if (normalizedTitle.includes('Service')) return '/services';
  if (normalizedTitle.includes('Sadaqa')) return '/sadaqa';
  if (normalizedTitle.includes('Visa')) return '/visa';
  if (normalizedTitle.includes('Contact')) return '/contact';
  return '/';
};

export const MiniCard: React.FC<MiniCardProps> = ({ imageSrc, title, href, onClick }) => {
  const linkHref = href || getHrefFromTitle(title);
  
  const cardContent = (
    <div
      className="relative col-span-1 w-full h-full rounded-3xl rounded-br-none overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:scale-[1.02]"
    >
      <Image src={imageSrc} alt="" fill sizes="(min-width: 1024px) 200px, 50vw" className="object-cover" />
      <div className="bg-linear-to-b from-black/60 via-transparent to-black/50 lg:from-transparent absolute inset-0 transition-opacity duration-300 group-hover:opacity-80" />
      <h3 className="absolute inset-x-4 top-4 text-left text-white text-lg leading-tight font-medium z-10 lg:inset-x-5 lg:top-5 lg:text-xl">
        {title}
      </h3>
      <div className="absolute -bottom-px -right-px bg-ink rounded-tl-3xl w-14 h-14 lg:w-16 lg:h-16 flex items-center justify-center group-hover:bg-ink/90 transition-colors duration-300">
        <div className="bg-primary relative rounded-full w-10 h-10 flex items-center justify-center group-hover:bg-primary/90 transition-colors duration-300">
          <ArrowUpRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
        </div>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <div onClick={onClick}>
        {cardContent}
      </div>
    );
  }

  return (
    <Link href={linkHref}>
      {cardContent}
    </Link>
  );
};

export default MiniCard;


