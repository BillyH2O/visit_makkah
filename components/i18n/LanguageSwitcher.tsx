'use client'

import { useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Check, ChevronDown } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { LANGUAGES, LOCALES, localizePath, type Locale } from '@/lib/i18n/config'
import { cn } from '@/lib/utils'
import { useI18n } from './I18nProvider'

const Flag = ({ locale }: { locale: Locale }) => (
  <Image src={LANGUAGES[locale].flag} alt="" width={24} height={18} unoptimized className="h-[18px] w-6 shrink-0 rounded-[3px] object-cover ring-1 ring-black/10" />
)

export default function LanguageSwitcher({ className }: { className?: string }) {
  const { locale: current, t } = useI18n()
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Rechargement complet : la langue et le sens de lecture changent pour toute la page
  const change = (e: React.MouseEvent, locale: Locale) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    const { search, hash } = window.location
    window.location.assign(localizePath(pathname, locale) + search + hash)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={`${t('Changer de langue')} : ${LANGUAGES[current].label}`}
        className={cn('flex h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-2.5 transition-colors hover:border-primary', className)}
      >
        <Flag locale={current} />
        <ChevronDown className={cn('h-4 w-4 text-stone-600 transition-transform', open && 'rotate-180')} aria-hidden />
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="w-48 rounded-xl border-stone-200 p-1.5 font-body shadow-xl">
        <ul>
          {LOCALES.map((locale) => (
            <li key={locale}>
              <a
                href={localizePath(pathname, locale)}
                hrefLang={locale}
                lang={locale}
                aria-current={locale === current ? 'true' : undefined}
                onClick={(e) => change(e, locale)}
                className={cn('flex h-11 items-center gap-3 rounded-lg px-3 text-[15px] text-ink hover:bg-stone-100', locale === current && 'font-semibold')}
              >
                <Flag locale={locale} />
                {LANGUAGES[locale].label}
                {locale === current && <Check className="ms-auto h-4 w-4 text-primary" aria-hidden />}
              </a>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
