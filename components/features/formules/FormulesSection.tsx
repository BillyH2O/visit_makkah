import FormuleCard from "@/components/features/formules/FormuleCard";
import FormulesComparison from "@/components/features/formules/FormulesComparison";
import Loader from "@/components/ui/Loader";
import { useProductsByCategory } from "@/hooks/useProducts";

export const FormulesSection = () => {
  const { data: standard, loading: standardLoading } = useProductsByCategory("OFFRE", { isPremium: false });
  const { data: premium, loading: premiumLoading } = useProductsByCategory("OFFRE", { isPremium: true });
  const products = [...(standard ?? []), ...(premium ?? [])];

  return (
    <section id="formules" className="w-full bg-[#E9F2FC] px-4 pb-20 pt-32 font-body md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="font-display text-3xl font-bold text-navy md:text-[2.75rem] md:leading-tight">
            Nos formules Omra
          </h1>
          <span className="h-0.5 w-16 bg-primary" aria-hidden />
          <p className="text-base text-black md:text-lg">Choisissez la formule spirituelle qui vous correspond.</p>
          <p className="text-sm text-slate-600">Aucune Omra ne peut être accomplie durant la période du Hajj.</p>
        </div>

        {standardLoading || premiumLoading ? (
          <Loader label="Chargement des formules..." />
        ) : products.length === 0 ? (
          <p className="py-16 text-center text-slate-600">Les formules sont momentanément indisponibles.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {products.map((p) => (
                <FormuleCard key={p.id} product={p} featured={premium?.includes(p)} />
              ))}
            </div>
            <FormulesComparison products={products} />
          </>
        )}
      </div>
    </section>
  );
};
