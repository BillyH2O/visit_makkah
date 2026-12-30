"use client"

import { useState } from 'react'
import { useI18n } from '@/components/i18n/I18nProvider'
import Link from '@/components/i18n/Link'
import { rich } from '@/components/i18n/rich'
import { cn } from '@/lib/utils'
import { useCheckout } from '@/hooks/useCheckout'
import Button from '@/components/ui/MainButton'
import { LEGAL_PATHS } from '@/lib/legal/company'

type Props = {
  productId: string
  quantity?: number
  peopleCount?: number
  reservationDate?: Date
  className?: string
  label?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'secondary' | 'neutral'
  disabled?: boolean
  /** Sur PC : case CGV et bouton côte à côte au lieu d'empilés */
  inline?: boolean
  /** Couleur du fond derrière la case CGV (mode inline) : texte adapté, sans pastille */
  tone?: 'light' | 'dark'
}

export default function CheckoutButton({ productId, quantity = 1, peopleCount, reservationDate, className, label = 'Réserver', size = 'sm', variant = 'secondary', disabled, inline = false, tone }: Props) {
  const { t } = useI18n()
  const { startCheckout, loading } = useCheckout()
  const [accepted, setAccepted] = useState(false)

  return (
    <div className={inline ? 'flex w-full flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between' : 'space-y-2'}>
      <label
        className={cn(
          'flex w-fit items-center gap-2 cursor-pointer',
          tone
            ? cn('text-sm', tone === 'dark' ? 'text-white/85' : 'text-black/75')
            : 'rounded-full bg-white/90 px-3 py-1.5 text-xs leading-snug font-medium text-black shadow-sm backdrop-blur-sm'
        )}
      >
        <input
          type="checkbox"
          className={cn('h-4 w-4 shrink-0 cursor-pointer', tone ? 'accent-primary' : 'accent-black')}
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
        />
        <span>
          {rich(t("J'accepte les {cgv}"), {
            cgv: <Link href={LEGAL_PATHS.cgv} target="_blank" className={cn('underline font-semibold', tone === 'dark' ? 'text-white' : 'text-black')}>{t('CGV')}</Link>,
          })}
        </span>
      </label>
      <Button
        label={loading ? '...' : t(label)}
        size={size}
        variant={variant}
        blur={true}
        className={cn('relative z-10 cursor-pointer', className)}
        disabled={disabled || loading || !accepted}
        onClick={() => {
          if (disabled || !accepted) return
          startCheckout(productId, { quantity, peopleCount: peopleCount || 1, reservationDate: reservationDate?.toISOString() })
        }}
      />
    </div>
  )
}
