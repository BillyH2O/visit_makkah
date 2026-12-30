"use client"
import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, CalendarDays, ImageOff, Pencil, Plus, Tag, Trash2 } from 'lucide-react'
import AdminHeader from '@/components/admin/common/AdminHeader'
import { getFormuleImage } from '@/data/features/formules/images'
import { useAdminProducts, type AdminProduct } from '@/hooks/useAdminProducts'
import { cn } from '@/lib/utils'
import type { CategoryCode } from '@/types/product'
import ProductAvailabilityAdmin from './ProductAvailabilityAdmin'
import ProductForm from './ProductForm'
import ProductPricePeriodsAdmin from './ProductPricePeriodsAdmin'

const categories: { id: CategoryCode; label: string }[] = [
  { id: 'OFFRE', label: 'Formules' },
  { id: 'SERVICE', label: 'Services' },
  { id: 'SADAQA', label: 'Sadaqa' },
  { id: 'VISA', label: 'Visa' },
]

type View = { mode: 'list' | 'create' } | { mode: 'edit' | 'dates' | 'prices'; id: string }

const primaryButton = 'inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-ink transition-colors hover:bg-primary/85'
const outlineButton = 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-3 text-sm font-medium text-ink transition-colors hover:border-primary hover:bg-stone-50'

export default function OffresAdmin() {
  const [activeCategory, setActiveCategory] = useState<CategoryCode>('OFFRE')
  const { data, loading, error, updateProduct, createProduct, deleteProduct } = useAdminProducts(activeCategory)
  const [view, setView] = useState<View>({ mode: 'list' })
  const backToList = () => setView({ mode: 'list' })
  const product = 'id' in view ? data?.find((p) => p.id === view.id) : undefined

  const handleDelete = async ({ id, name }: AdminProduct) => {
    if (!confirm(`Supprimer définitivement « ${name} » ?`)) return
    try {
      await deleteProduct(id)
    } catch (e) {
      alert('Erreur lors de la suppression')
      console.error(e)
    }
  }

  if (loading) {
    return <p className="py-16 text-center text-stone-600">Chargement…</p>
  }

  if (view.mode === 'create' || product) {
    return (
      <div>
        <button type="button" onClick={backToList} className={cn(outlineButton, 'mb-6')}>
          <ArrowLeft className="h-4 w-4" aria-hidden /> Retour aux offres
        </button>
        {view.mode === 'dates' && product && <ProductAvailabilityAdmin productId={product.id} productName={product.name} />}
        {view.mode === 'prices' && product && (
          <ProductPricePeriodsAdmin productId={product.id} productName={product.name} basePrice={product.price != null ? Math.round(product.price * 100) : null} />
        )}
        {(view.mode === 'create' || view.mode === 'edit') && (
          <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
            <h1 className="mb-5 font-display text-xl font-bold">{product ? product.name : 'Nouvelle offre'}</h1>
            <ProductForm
              product={product ?? null}
              onSave={async (values) => {
                if (product) await updateProduct(product.id, values)
                else await createProduct(activeCategory, values)
                backToList()
              }}
              onCancel={backToList}
            />
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      <AdminHeader title="Offres" description="Textes, prix et dates de tout ce qui est vendu sur le site.">
        <button type="button" onClick={() => setView({ mode: 'create' })} className={primaryButton}>
          <Plus className="h-4 w-4" aria-hidden /> Ajouter une offre
        </button>
      </AdminHeader>

      <div className="mb-5 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={activeCategory === cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              'h-10 rounded-full border px-4 text-sm font-medium transition-colors',
              activeCategory === cat.id ? 'border-ink bg-ink text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-primary'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">Impossible de charger les offres. Rechargez la page.</p>}
      {data?.length === 0 && <p className="rounded-xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center text-stone-600">Aucune offre dans cette catégorie.</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {data?.map((item) => {
          const photo = getFormuleImage(item.slug)
          const image = photo?.src ?? item.imageUrl
          return (
          <article key={item.id} className="flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white">
            <div className="relative h-44 bg-stone-100">
              {image ? (
                <Image src={image} alt="" fill sizes="(min-width: 1280px) 330px, (min-width: 640px) 50vw, 100vw" unoptimized={!photo} className={cn('object-cover', photo?.className)} />
              ) : (
                <ImageOff className="absolute inset-0 m-auto h-6 w-6 text-stone-400" aria-hidden />
              )}
              <span className={cn('absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold', item.active ? 'bg-green-100 text-green-900' : 'bg-stone-200 text-stone-700')}>
                {item.active ? 'En ligne' : 'Masquée'}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h2 className="font-semibold">{item.name}</h2>
              {item.detailTitle && item.detailTitle !== item.name && <p className="text-sm text-stone-600">{item.detailTitle}</p>}
              <p className="mb-4 mt-2 text-lg font-bold">
                {item.price != null ? `${item.price} €` : 'Sur devis'}
                {item.firstPrice != null && <span className="ml-2 text-sm font-normal text-stone-500 line-through">{item.firstPrice} €</span>}
              </p>
              <div className="mt-auto grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setView({ mode: 'edit', id: item.id })} className={cn(primaryButton, 'col-span-2 h-10')}>
                  <Pencil className="h-4 w-4" aria-hidden /> Modifier
                </button>
                <button type="button" onClick={() => setView({ mode: 'dates', id: item.id })} className={outlineButton}>
                  <CalendarDays className="h-4 w-4" aria-hidden /> Dates
                </button>
                <button type="button" onClick={() => setView({ mode: 'prices', id: item.id })} className={outlineButton}>
                  <Tag className="h-4 w-4" aria-hidden /> Prix par période
                </button>
                <button type="button" onClick={() => handleDelete(item)} className="col-span-2 inline-flex h-9 items-center justify-center gap-2 text-sm font-medium text-red-700 hover:underline">
                  <Trash2 className="h-4 w-4" aria-hidden /> Supprimer
                </button>
              </div>
            </div>
          </article>
          )
        })}
      </div>
    </div>
  )
}
