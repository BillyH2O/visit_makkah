"use client";

import Link from "next/link";
import FormuleCard from "@/components/features/formules/FormuleCard";
import Loader from "@/components/ui/Loader";
import { useProductsByCategory } from "@/hooks/useProducts";
import { SERVICE_TYPES, serviceHref, serviceType, type ServiceType } from "@/lib/services";
import { cn } from "@/lib/utils";

export const ServicesSection = ({ type }: { type?: ServiceType }) => {
  const { data, loading } = useProductsByCategory("SERVICE");
  const products = (data ?? []).filter((product) => !type || serviceType(product.name) === type);
  const filters = [{ value: undefined, label: "Tout" }, ...SERVICE_TYPES];

  return (
    <section id="services" className="w-full bg-[#F7F5F1] px-5 pb-20 pt-32 font-body md:px-16 xl:px-24 2xl:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="font-display text-3xl font-bold text-ink md:text-[2.75rem] md:leading-tight">
            {SERVICE_TYPES.find(({ value }) => value === type)?.title ?? "Nos services"}
          </h1>
          <span className="h-0.5 w-16 bg-primary" aria-hidden />
          <p className="text-base text-black md:text-lg">Sur place, nous nous occupons de tout.</p>
        </div>

        <nav aria-label="Types de services" className="flex flex-wrap justify-center gap-2">
          {filters.map(({ value, label }) => (
            <Link
              key={label}
              href={serviceHref(value)}
              scroll={false}
              aria-current={value === type ? "page" : undefined}
              className={cn(
                "flex h-10 items-center rounded-full border px-5 text-sm font-medium transition-colors",
                value === type ? "border-ink bg-ink text-white" : "border-stone-300 bg-white text-black hover:border-primary"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        {loading ? (
          <Loader label="Chargement des services..." />
        ) : products.length === 0 ? (
          <p className="py-16 text-center text-stone-600">Aucun service disponible ici pour le moment.</p>
        ) : (
          <div className="flex flex-wrap items-start justify-center gap-5">
            {products.map((product) => (
              <FormuleCard
                key={product.id}
                product={product}
                fitContent
                className="w-full md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
