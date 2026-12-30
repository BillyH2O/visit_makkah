import { offersData } from "@/data";
import { getFormuleImage } from "@/data/features/formules/images";
import { sortFormules } from "@/data/features/formules/order";
import { useProductsByCategory } from "@/hooks/useProducts";
import Loader from "@/components/ui/Loader";
import PhotoCard from "@/components/ui/PhotoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const OfferSection = () => {
  // Page d'accueil : toutes les offres, premium comprise
  const { data: products, loading } = useProductsByCategory("OFFRE");
  return (
    <section className="flex w-full flex-col gap-10">
      <SectionTitle {...offersData.text} />
      {loading ? (
        <Loader label="Chargement des offres..." />
      ) : (
        // Sur mobile, les cartes défilent sur le côté pour ne pas allonger la page
        <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {sortFormules(products ?? []).map((p) => {
            const photo = getFormuleImage(p.slug);
            return (
              <li key={p.id} className="w-[80%] shrink-0 snap-start sm:w-auto">
                <PhotoCard
                  href="/formules"
                  image={photo?.src || p.imageUrl || "/images/placeholder.png"}
                  imageAlt={photo?.alt}
                  imageClassName={photo?.className}
                  badge={p.isPremium ? "Recommandée" : undefined}
                  title={p.detailTitle || p.name}
                  price={p.unitAmount}
                  oldPrice={p.firstUnitAmount}
                  priceLabel="À partir de"
                />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
