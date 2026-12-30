import { SectionTitle} from '../../../ui/SectionTitle'
import OfferCard from './OfferCard'
import { offersData } from '@/data'
import { getFormuleImage } from '@/data/features/formules/images'
import { useProductsByCategory } from '@/hooks/useProducts'
import Loader from '@/components/ui/Loader'

export const OfferSection = () => {
  // Page d'accueil : afficher toutes les offres (premium incluses)
  const { data: products, loading } = useProductsByCategory('OFFRE')
  return (
    <div className="flex flex-col items-center gap-16 w-full">
      <SectionTitle 
        label={offersData.text.label}
        title={offersData.text.title}
        text={offersData.text.text}
        warningText={offersData.text.warningText}
      />
      {loading ? (
        <Loader label="Chargement des offres..." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {(products ?? []).map((p) => {
            const photo = getFormuleImage(p.slug)
            const imageClassName = photo ? photo.className : (p.metadata as { imageClassName?: string } | null)?.imageClassName
            return (
              <OfferCard
                key={p.id}
                imageSrc={photo?.src || p.landingImageUrl || p.imageUrl || '/images/placeholder.png'}
                imageAlt={photo?.alt || p.name}
                gradientClassName={p.landingGradientClassName || 'rounded-4xl'}
                title={p.landingTitle || p.name}
                bio={p.landingBio || undefined}
                buttonLabel={'Découvrir'}
                imageClassName={imageClassName}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}