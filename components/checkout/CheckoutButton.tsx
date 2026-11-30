"use client"

import { useState } from 'react'
import Link from 'next/link'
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
}

export default function CheckoutButton({ productId, quantity = 1, peopleCount, reservationDate, className, label = 'Réserver', size = 'sm', variant = 'secondary', disabled, inline = false }: Props) {
  const { startCheckout, loading } = useCheckout()
  const [accepted, setAccepted] = useState(false)

  return (
    <div className={inline ? 'flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center' : 'space-y-2'}>
      <label className={cn('flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs leading-snug font-medium text-black shadow-sm backdrop-blur-sm cursor-pointer', inline ? 'justify-center py-2.5 sm:w-fit sm:justify-start sm:py-1.5' : 'w-fit')}>
        <input
          type="checkbox"
          className="h-4 w-4 shrink-0 cursor-pointer accent-black"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
        />
        <span>
          J&apos;accepte les{' '}
          <Link href={LEGAL_PATHS.cgv} target="_blank" className="underline font-semibold text-black">
            CGV
          </Link>
        </span>
      </label>
      <Button
        label={loading ? '...' : label}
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
