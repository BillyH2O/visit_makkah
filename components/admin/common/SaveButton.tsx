"use client"

import { cn } from '@/lib/utils'

type Props = {
  saving?: boolean
  label?: string
  className?: string
  expand?: boolean
}

export default function SaveButton({ saving, label = 'Enregistrer', className, expand }: Props) {
  return (
    <button
      type="submit"
      disabled={saving}
      className={cn(
        'h-11 px-6 rounded-lg bg-ink text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50',
        expand ? 'flex-1' : undefined,
        className,
      )}
    >
      {saving ? 'Enregistrement…' : label}
    </button>
  )
}
