import { servicesData } from "@/data";
import { useProductsByCategory } from "@/hooks/useProducts";
import { serviceHref, serviceType } from "@/lib/services";
import Loader from "@/components/ui/Loader";
import PhotoCard from "@/components/ui/PhotoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const ServiceSection = () => {
  const { data: services, loading } = useProductsByCategory("SERVICE");
  return (
    <section className="flex w-full flex-col gap-10">
      <SectionTitle {...servicesData.text} />
      {loading ? (
        <Loader label="Chargement des services..." />
      ) : (
        // Sur mobile, les cartes défilent sur le côté pour ne pas allonger la page
        <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {(services ?? []).map((s) => {
            const title = s.detailTitle || s.name;
            // Pas de texte qui répète le titre
            const text = s.landingBio && !title.includes(s.landingBio.trim()) ? s.landingBio : undefined;
            return (
            <li key={s.id} className="w-[80%] shrink-0 snap-start sm:w-auto">
              <PhotoCard
                href={serviceHref(serviceType(s.name))}
                image={s.imageUrl || "/images/placeholder.png"}
                imageClassName={(s.metadata as { imageClassName?: string } | null)?.imageClassName}
                title={title}
                text={text}
                price={s.unitAmount}
                oldPrice={s.firstUnitAmount}
              />
            </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default ServiceSection;
