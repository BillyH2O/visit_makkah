"use client";
import React from "react";
import { MiniCard } from "./MiniCard";
import { upsellData } from "@/data";
import { Badge } from "@/components/ui/Badge";

export const UpsellSection: React.FC = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-12">
        <Badge label="Nos rubriques" />
      <div className="w-full grid grid-cols-2 auto-rows-[10.5rem] gap-3 sm:gap-4 lg:h-80 lg:grid-cols-6 lg:auto-rows-fr">
        {upsellData.items.map((item, idx) => (
            <MiniCard key={idx} imageSrc={item.image} title={item.text} href={item.href} />
            ))}
        </div>
    </div>
  );
};

export default UpsellSection;


