"use client"

import { useMemo, useState } from 'react'
import { useI18n } from '@/components/i18n/I18nProvider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { fieldClass, labelClass, selectClass } from '@/lib/form-styles'
import { cn } from '@/lib/utils'

const NATIONALITIES = ['France', 'Schengen (autre)', 'USA', 'UK', 'Algérie', 'Maroc', 'Tunisie', 'Autre'] as const
type Nationality = (typeof NATIONALITIES)[number]

type Eligibility = {
  eligible: boolean
  label: string
  note?: string
}

export default function EligibilitySimulator({ id }: { id: string }) {
  const { t } = useI18n()
  const [nationality, setNationality] = useState<Nationality>('France')
  const [age, setAge] = useState('30')
  const [isMuslim, setIsMuslim] = useState<boolean>(true)
  const [hasResidentPermit, setHasResidentPermit] = useState<boolean>(false)
  const [hasValidVisaUsed, setHasValidVisaUsed] = useState<boolean>(false)

  const result = useMemo(() => {
    const omra: Eligibility = {
      eligible: isMuslim,
      label: isMuslim ? 'Éligible' : 'Non éligible',
      note: "Visa Omra généralement réservé aux voyageurs musulmans.",
    }

    const isAlgMar = nationality === 'Algérie' || nationality === 'Maroc'
    const isTun = nationality === 'Tunisie'
    const foreignersCond = age !== '' && Number(age) < 60 && (hasResidentPermit || hasValidVisaUsed)

    const foreigners: Eligibility = isTun
      ? { eligible: false, label: 'Non éligible', note: "Tunisie: difficultés actuelles pour l'e‑Visa." }
      : {
          eligible: isAlgMar && foreignersCond,
          label: isAlgMar && foreignersCond ? 'Éligible' : 'Non éligible',
          note:
            "Algérie/Maroc, < 60 ans, et soit titre de séjour USA/UK/UE, soit visa USA/UK ≥ 3 mois déjà utilisé. (Le visa Schengen n'est plus accepté)",
        }

    const isSchengenNat = nationality === 'France' || nationality === 'Schengen (autre)'
    const isUSorUKNat = nationality === 'USA' || nationality === 'UK'
    const tourist: Eligibility = {
      eligible: isSchengenNat || isUSorUKNat,
      label: isSchengenNat || isUSorUKNat ? 'Éligible' : 'Non éligible',
      note: "Ressortissants Schengen, USA, Royaume‑Uni. Attention: détenir un visa Schengen ne suffit plus pour un e‑Visa touriste.",
    }

    return { omra, foreigners, tourist }
  }, [nationality, age, isMuslim, hasResidentPermit, hasValidVisaUsed])

  const visas = [
    { title: "Visa Omra", status: result.omra },
    { title: "Visa touriste, étrangers résidant en Schengen, USA ou UK", status: result.foreigners },
    { title: "Visa touriste (e-Visa)", status: result.tourist },
  ]
  const checks = [
    { label: "Voyageur musulman", checked: isMuslim, onChange: setIsMuslim },
    { label: "Titre de séjour USA, UK ou UE", checked: hasResidentPermit, onChange: setHasResidentPermit },
    { label: "Visa USA ou UK, encore valable 3 mois et déjà utilisé (Schengen non accepté)", checked: hasValidVisaUsed, onChange: setHasValidVisaUsed },
  ]

  return (
    <div id={id} className="grid w-full max-w-5xl scroll-mt-28 items-start gap-5 font-body lg:grid-cols-[1.35fr_1fr]">
      <div className="grid gap-4 rounded-xl bg-white p-6 sm:grid-cols-2 md:p-8">
        <div>
          <label htmlFor="visa-nationalite" className={labelClass}>{t('Nationalité')}</label>
          <Select value={nationality} onValueChange={(value) => { if (value) setNationality(value as Nationality) }}>
            <SelectTrigger id="visa-nationalite" className={selectClass}><SelectValue /></SelectTrigger>
            <SelectContent>
              {NATIONALITIES.map((option) => <SelectItem key={option} value={option}>{t(option)}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label htmlFor="visa-age" className={labelClass}>{t('Âge')}</label>
          <input id="visa-age" type="number" inputMode="numeric" min={0} max={120} value={age} onChange={(e) => setAge(e.target.value)} className={fieldClass} />
        </div>
        <div className="space-y-2.5 sm:col-span-2">
          {checks.map(({ label, checked, onChange }) => (
            <label key={label} className="flex cursor-pointer items-start gap-3 rounded-lg border border-stone-300 px-4 py-3 text-[15px] has-checked:border-ink">
              <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-ink" />
              {t(label)}
            </label>
          ))}
        </div>
      </div>

      <aside aria-live="polite" className="rounded-xl bg-ink p-6 text-white md:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{t('Votre résultat')}</p>
        <ul className="mt-4 divide-y divide-white/20">
          {visas.map(({ title, status }) => (
            <li key={title} className="py-4 first:pt-0">
              <div className="flex items-start justify-between gap-4">
                <span className="font-semibold leading-snug">{t(title)}</span>
                <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", status.eligible ? "bg-green-100 text-green-900" : "bg-white/15 text-white")}>
                  {t(status.label)}
                </span>
              </div>
              {!status.eligible && status.note && <p className="mt-1.5 text-sm leading-relaxed text-white/80">{t(status.note)}</p>}
            </li>
          ))}
        </ul>
        <p className="border-t border-white/20 pt-4 text-xs leading-relaxed text-white/80">
          {t("Résultat indicatif : les règles peuvent changer selon l'administration saoudienne.")}
        </p>
      </aside>
    </div>
  )
}
