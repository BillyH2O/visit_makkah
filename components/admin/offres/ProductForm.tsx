"use client"
import { useState } from 'react'
import type { AdminProduct } from '@/hooks/useAdminProducts'
import SaveButton from '@/components/admin/common/SaveButton'
import Image from 'next/image'
import ProductTranslationsFields, { cleanTranslations } from '@/components/admin/offres/ProductTranslationsFields'
import { sadaqaContent } from '@/data/features/sadaqa/content'
import type { ProductTranslations } from '@/lib/i18n/product'
import { getFormuleImage } from '@/data/features/formules/images'

type Props = {
  product: AdminProduct | null
  onSave: (data: Partial<AdminProduct>) => Promise<void>
  onCancel: () => void
}

export default function ProductForm({ product, onSave, onCancel }: Props) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    description: product?.description || '',
    landingTitle: product?.landingTitle || '',
    landingBio: product?.landingBio || '',
    landingGradientClassName: product?.landingGradientClassName || '',
    landingImageUrl: product?.landingImageUrl || '',
    detailTitle: product?.detailTitle || '',
    longDescriptionHtml: product?.longDescriptionHtml || '',
    detailColorHex: product?.detailColorHex || '',
    imageUrl: product?.imageUrl || '',
    price: product?.price?.toString() || '',
    firstPrice: product?.firstPrice?.toString() || '',
    isPremium: product?.isPremium || false,
    active: product?.active !== false,
    infoLabel: (product?.metadata as { infoLabel?: string } | null)?.infoLabel || '',
    includedPeople: ((product?.metadata as { includedPeople?: number } | null)?.includedPeople ?? '') as number | string,
    extraPerPersonEuro: (() => {
      const cents = (product?.metadata as { extraPerPersonCents?: number } | null)?.extraPerPersonCents
      return cents != null ? String(Math.round(cents / 100)) : ''
    })(),
    imageClassName: (product?.metadata as { imageClassName?: string } | null)?.imageClassName || '',
  })
  const [translations, setTranslations] = useState<ProductTranslations>(product?.metadata?.translations ?? {})
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload: Partial<AdminProduct> = {
        ...formData,
        price: formData.price && formData.price.trim() !== '' ? Number.parseFloat(formData.price) : null,
        firstPrice: formData.firstPrice && formData.firstPrice.trim() !== '' ? Number.parseFloat(formData.firstPrice) : null,
        metadata: {
          ...product?.metadata,
          infoLabel: formData.infoLabel || undefined,
          includedPeople:
            typeof formData.includedPeople === 'string'
              ? (formData.includedPeople.trim() === '' ? undefined : Number.parseInt(formData.includedPeople))
              : formData.includedPeople,
          extraPerPersonCents:
            typeof formData.extraPerPersonEuro === 'string' && formData.extraPerPersonEuro.trim() !== ''
              ? Math.round(Number.parseFloat(formData.extraPerPersonEuro) * 100)
              : undefined,
          imageClassName: formData.imageClassName.trim() || undefined,
          translations: cleanTranslations(translations),
        },
      }
      await onSave(payload)
    } catch {
      alert('L’enregistrement a échoué. Vérifiez les champs et réessayez.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium mb-1">Nom</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Titre affiché</label>
          <input
            type="text"
            value={formData.detailTitle}
            onChange={(e) => setFormData({ ...formData, detailTitle: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Prix (€)</label>
          <input
            type="number"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Prix avant promo (€)</label>
          <input
            type="number"
            step="0.01"
            value={formData.firstPrice}
            onChange={(e) => setFormData({ ...formData, firstPrice: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
            placeholder="Laissez vide si pas de promo"
          />
        </div>

        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Personnes incluses</label>
            <input
              type="number"
              min={0}
              value={formData.includedPeople}
              onChange={(e) => setFormData({ ...formData, includedPeople: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
              placeholder="Ex: 3"
            />
            <p className="text-xs text-stone-500 mt-1">Nombre de personnes incluses dans le prix de base</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Supplément par personne (€)</label>
            <input
              type="number"
              min={0}
              value={formData.extraPerPersonEuro}
              onChange={(e) => setFormData({ ...formData, extraPerPersonEuro: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
              placeholder="Ex: 100"
            />
            <p className="text-xs text-stone-500 mt-1">Montant ajouté par personne au-delà du seuil inclus</p>
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Description (HTML)</label>
          <textarea
            value={formData.longDescriptionHtml}
            onChange={(e) => setFormData({ ...formData, longDescriptionHtml: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Information sous le prix</label>
          <input
            type="text"
            value={formData.infoLabel}
            onChange={(e) => setFormData({ ...formData, infoLabel: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
            placeholder="Ex: +100€/personne supplémentaire"
          />
          <p className="text-xs text-stone-500 mt-1">Label d&apos;information affiché sous le prix</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Image (URL)</label>
          <input
            type="text"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
            placeholder="/images/makkah_illustration.png"
          />
          {formData.imageUrl && (
            <Image width={500} height={500} src={formData.imageUrl} alt="Preview" className="mt-2 h-24 w-32 object-cover rounded border" />
          )}
          {product && getFormuleImage(product.slug) && (
            <p className="mt-1 text-xs text-stone-500">La photo de cette formule est fixée dans le code : ce champ ne la change pas.</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Titre sur la page d&apos;accueil</label>
          <input
            type="text"
            value={formData.landingTitle}
            onChange={(e) => setFormData({ ...formData, landingTitle: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Image sur la page d&apos;accueil (URL)</label>
          <input
            type="text"
            value={formData.landingImageUrl}
            onChange={(e) => setFormData({ ...formData, landingImageUrl: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
            placeholder="/images/landing_premium.png"
          />
          {formData.landingImageUrl && (
            <Image width={500} height={500} src={formData.landingImageUrl} alt="Preview landing" className="mt-2 h-24 w-32 object-cover rounded border" />
          )}
          <p className="text-xs text-stone-500 mt-1">Image pour la page d&apos;accueil (si différente de l&apos;image détail)</p>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Texte sur la page d&apos;accueil</label>
          <textarea
            value={formData.landingBio}
            onChange={(e) => setFormData({ ...formData, landingBio: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
            rows={2}
          />
        </div>
      </div>

      <ProductTranslationsFields
        french={{
          title: formData.detailTitle || formData.name,
          description: formData.longDescriptionHtml,
          infoLabel: formData.infoLabel,
          landingBio: formData.landingBio,
        }}
        value={translations}
        onChange={setTranslations}
        fixedInCode={!!product && product.slug in sadaqaContent}
      />

      <details className="rounded-lg border border-stone-200 p-4">
        <summary className="cursor-pointer text-sm font-medium">Réglages techniques</summary>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium mb-1">Dégradé sur la page d&apos;accueil</label>
            <input
              type="text"
              value={formData.landingGradientClassName}
              onChange={(e) => setFormData({ ...formData, landingGradientClassName: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
              placeholder="rounded-4xl bg-[linear-gradient(...)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Couleur (hex)</label>
            <input
              type="text"
              value={formData.detailColorHex}
              onChange={(e) => setFormData({ ...formData, detailColorHex: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
              placeholder="#FDF6E2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Classes CSS pour l&apos;image</label>
            <input
              type="text"
              value={formData.imageClassName}
              onChange={(e) => setFormData({ ...formData, imageClassName: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary"
              placeholder="Ex: scale-110 hover:scale-105"
            />
            <p className="text-xs text-stone-500 mt-1">Classes Tailwind CSS à appliquer à l&apos;image (ex: scale, hover effects, etc.)</p>
          </div>
        </div>
      </details>

      <div className="flex gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.isPremium}
            onChange={(e) => setFormData({ ...formData, isPremium: e.target.checked })}
          />
          <span className="text-sm">Premium</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.active}
            onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
          />
          <span className="text-sm">En ligne sur le site</span>
        </label>
      </div>

      <div className="flex gap-2">
        <SaveButton saving={saving} expand />
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-stone-200 rounded-lg hover:bg-stone-300"
        >
          Annuler
        </button>
      </div>
    </form>
  )
}

