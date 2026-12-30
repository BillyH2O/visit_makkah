"use client"

import { useI18n } from '@/components/i18n/I18nProvider'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type SelectorProps = {
  value?: number
  onValueChange: (value: number) => void
  className?: string
  triggerClassName?: string
  placeholder?: string
  label?: string
  isSadaqa?: boolean
  isTransport?: boolean
  /** « 4 pers. » au lieu de « 4 personnes », pour tenir sur une demi-ligne */
  compact?: boolean
}

export default function Selector({ 
  value, 
  onValueChange, 
  className,
  triggerClassName,
  placeholder = 'Nombre de personnes',
  label = 'Nombre de personnes au total',
  isSadaqa = false,
  isTransport = false,
  compact = false
}: SelectorProps) {
  const { t } = useI18n()
  const itemText = (num: number) => {
    if (isSadaqa) return `${num}`
    if (isTransport) return t(num === 1 ? '1 véhicule' : `${num} véhicules`)
    return t(num === 1 ? '1 personne' : `${num} personnes`)
  }
  const title = t(label || (isTransport ? 'Nombre de véhicules' : isSadaqa ? 'Quantité' : 'Nombre de personnes au total'))
  
  return (
    <div className={className}>
      <Select 
        value={value !== undefined ? String(value) : undefined} 
        onValueChange={(val) => onValueChange(Number(val))}
      >
        <SelectTrigger aria-label={title} className={`w-fit h-9 focus:ring-0 focus:ring-offset-0 focus:border-input ${triggerClassName || ''}`}>
          {value !== undefined ? (
            <SelectValue>{compact && !isSadaqa && !isTransport ? t(`${value} pers.`) : itemText(value)}</SelectValue>
          ) : (
            <span className="truncate text-start flex-1 text-muted-foreground">{t(placeholder)}</span>
          )}
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{title}</SelectLabel>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
              <SelectItem key={num} value={String(num)}>
                {itemText(num)}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
