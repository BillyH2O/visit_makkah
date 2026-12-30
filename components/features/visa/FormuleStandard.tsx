import FormuleCard from "@/components/features/formules/FormuleCard"
import { useProductsByCategory } from "@/hooks/useProducts"

const FormuleStandard = () => {
  const { data: products } = useProductsByCategory("VISA")
  return (
    <div className="w-full font-body grid justify-center gap-5 has-data-open:items-start md:grid-cols-[repeat(auto-fit,calc(50%-0.625rem))] lg:grid-cols-[repeat(auto-fit,calc(33.333%-0.834rem))]">
      {(products ?? []).map((product) => (
        <FormuleCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default FormuleStandard
