import PhotoCard from "@/components/ui/PhotoCard";
import { FEATURED_SADAQA } from "@/data/features/sadaqa/content";
import { getSadaqaContent } from "@/lib/sadaqa-content";
import type { ProductDTO } from "@/types/product";

const SadaqaCard = ({ product }: { product: ProductDTO }) => {
  const content = getSadaqaContent(product);
  return (
    <PhotoCard
      href={product.slug === FEATURED_SADAQA ? "/sadaqa" : `/sadaqa/${product.slug}`}
      image={content.image}
      imageClassName={content.imageClassName}
      title={content.title}
      price={product.unitAmount}
    />
  );
};

export default SadaqaCard;
