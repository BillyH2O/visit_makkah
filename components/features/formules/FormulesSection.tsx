import { useI18n } from "@/components/i18n/I18nProvider";
import FormuleCard from "@/components/features/formules/FormuleCard";
import FormulesComparison from "@/components/features/formules/FormulesComparison";
import Loader from "@/components/ui/Loader";
import { useProductsByCategory } from "@/hooks/useProducts";

export const FormulesSection = () => {
  const { t } = useI18n();
  const { data: standard, loading: standardLoading } = useProductsByCategory("OFFRE", { isPremium: false });
  const { data: premium, loading: premiumLoading } = useProductsByCategory("OFFRE", { isPremium: true });
  const products = [...(standard ?? []), ...(premium ?? [])];

  return (
    <section id="formules" className="w-full bg-[#F7F5F1] px-5 pb-20 pt-32 font-body md:px-16 xl:px-24 2xl:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="font-display text-3xl font-bold text-ink md:text-[2.75rem] md:leading-tight">
            {t("Nos formules Omra")}
          </h1>
          <span className="h-0.5 w-16 bg-primary" aria-hidden />
          <p className="text-base text-black md:text-lg">{t("Choisissez la formule spirituelle qui vous correspond.")}</p>
          <p className="text-sm text-stone-600">{t("Aucune Omra ne peut être accomplie durant la période du Hajj.")}</p>
        </div>

        {standardLoading || premiumLoading ? (
          <Loader label="Chargement des formules..." />
        ) : products.length === 0 ? (
          <p className="py-16 text-center text-stone-600">{t("Les formules sont momentanément indisponibles.")}</p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 has-data-open:items-start md:grid-cols-2 xl:grid-cols-4">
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
