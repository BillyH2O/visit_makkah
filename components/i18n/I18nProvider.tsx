'use client'

import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { I18nProvider as DateLocaleProvider } from 'react-aria-components'
import type { Locale } from '@/lib/i18n/config'
import { createI18n, type Messages } from '@/lib/i18n/translate'

// Sans fournisseur, comme dans l'administration, tout reste en français
const I18nContext = createContext(createI18n('fr'))

export const useI18n = () => useContext(I18nContext)

export default function I18nProvider({ locale, messages, children }: { locale: Locale; messages: Messages; children: ReactNode }) {
  const i18n = useMemo(() => createI18n(locale, messages), [locale, messages])
  return (
    <I18nContext.Provider value={i18n}>
      <DateLocaleProvider locale={i18n.intl}>{children}</DateLocaleProvider>
    </I18nContext.Provider>
  )
}
