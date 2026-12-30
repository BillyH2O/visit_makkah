"use client"
import { useMemo } from 'react'
import { useI18n } from '@/components/i18n/I18nProvider'
import { testimonials, type TestimonialItem } from '@/data/testimonials'

export type { TestimonialItem }

export function useTestimonials() {
  const { locale, t } = useI18n()
  // Données statiques, sans requête API ; traductions dans locales/reviews.*
  const data = useMemo(
    () => (locale === 'fr' ? testimonials : testimonials.map((item) => ({ ...item, text: t(`avis:${item.id}`) }))),
    [locale, t]
  )
  return {
    data,
    loading: false,
    error: null,
  }
}


