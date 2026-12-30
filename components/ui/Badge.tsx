"use client"

import { useI18n } from "@/components/i18n/I18nProvider"

type Props = {
  label: string
}

export const Badge = ({ label }: Props) => (
  <p className="w-fit rounded-full border border-primary px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-wider text-primary">
    {useI18n().t(label)}
  </p>
)
