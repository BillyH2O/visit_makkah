import { offersData } from "@/data";
import { getFormuleImage } from "@/data/features/formules/images";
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
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(products ?? []).map((p) => {
            const photo = getFormuleImage(p.slug);
            return (
              <li key={p.id}>
                <PhotoCard
                  href="/formules"
                  image={photo?.src || p.imageUrl || "/images/placeholder.png"}
                  imageAlt={photo?.alt}
                  imageClassName={photo?.className}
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
