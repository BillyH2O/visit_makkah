import { useI18n } from "@/components/i18n/I18nProvider";
import { comparisonBySlug, comparisonRows } from "@/data/features/formules/comparison";
import type { ProductDTO } from "@/types/product";

const details = comparisonBySlug as Record<string, Record<string, string>>;

const FormulesComparison = ({ products }: { products: ProductDTO[] }) => {
  const { t, money } = useI18n();
  const columns = products.filter((p) => details[p.slug]);
  if (columns.length < 2) return null;

  const groupSize = (p: ProductDTO) => {
    const included = (p.metadata as { includedPeople?: number } | null)?.includedPeople;
    return included ? t(`1 à ${included}`) : "—";
  };

  return (
    <div className="rounded-xl bg-white p-5 md:p-6">
      <h2 className="font-display text-xl font-bold text-ink md:text-2xl">{t("Comparer en un coup d'œil")}</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm text-black">
          <thead>
            <tr className="border-b border-stone-200">
              <th scope="col" className="py-3 pe-4 text-start font-semibold">{t("Formule")}</th>
              {columns.map((p) => (
                <th key={p.id} scope="col" className="px-4 py-3 text-center font-semibold">
                  {t(details[p.slug].name)}
                  {p.unitAmount != null && ` · ${money(Math.round(p.unitAmount / 100))}`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row) => (
              <tr key={row.key} className="border-b border-stone-200">
                <th scope="row" className="py-3 pe-4 text-start font-semibold">{t(row.label)}</th>
                {columns.map((p) => (
                  <td key={p.id} className="px-4 py-3 text-center">{t(details[p.slug][row.key])}</td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row" className="py-3 pe-4 text-start font-semibold">{t("Taille du groupe")}</th>
              {columns.map((p) => (
                <td key={p.id} className="px-4 py-3 text-center">{groupSize(p)}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FormulesComparison;
