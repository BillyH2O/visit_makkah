"use client"

import { useI18n } from "@/components/i18n/I18nProvider"
import { Badge } from "./Badge"

type Props = {
  label: string
  title: string
  text?: string
  warningText?: string
  darkMode?: boolean
  /** "h1" quand c'est le titre de la page */
  as?: "h1" | "h2"
}

export const SectionTitle = ({ label, title, text, warningText, darkMode = false, as: Heading = "h2" }: Props) => {
  const { t } = useI18n()
  const textColor = darkMode ? "text-white" : "text-black"

  return (
    <div className="relative flex w-full flex-col items-center text-center font-body">
      <Badge label={label} />
      <Heading className={`mt-5 max-w-3xl font-display text-3xl font-bold leading-tight md:text-[2.5rem] ${darkMode ? "text-white" : "text-ink"}`}>
        {t(title)}
      </Heading>
      {text && <p className={`mt-3 max-w-2xl text-base leading-relaxed md:text-lg ${textColor}`}>{t(text)}</p>}
      {warningText && <p className="mt-2 max-w-2xl text-sm text-stone-600">{t(warningText)}</p>}
    </div>
  )
}
