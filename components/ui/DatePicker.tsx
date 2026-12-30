"use client"

import * as React from "react"
import { format } from "date-fns"
import { ar, enGB, fr } from "date-fns/locale"
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react"
import { useI18n } from "@/components/i18n/I18nProvider"
import { Calendar } from "@/components/ui/calendar-rac"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { today, getLocalTimeZone, CalendarDate, DateValue } from "@internationalized/date"

const DATE_LOCALES = { fr, en: enGB, ar }

type DatePickerProps = {
  date?: Date
  onSelect?: (date: Date | undefined) => void
  disabledDates?: Date[]
  availableDates?: Date[]
  unavailableDates?: Date[]
  className?: string
  placeholder?: string
  /** Version courte, pour tenir sur une demi-ligne */
  compact?: boolean
}

// Convert Date to CalendarDate
function dateToCalendarDate(date: Date): CalendarDate {
  // Jour local : toISOString() reculerait d'un jour à l'est de Greenwich
  return new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate())
}

// Convert CalendarDate to Date
function calendarDateToDate(calendarDate: CalendarDate): Date {
  return new Date(calendarDate.year, calendarDate.month - 1, calendarDate.day)
}

export function DatePicker({
  date,
  onSelect,
  disabledDates = [],
  availableDates = [],
  unavailableDates = [],
  className,
  placeholder = "Sélectionner une date",
  compact = false,
}: DatePickerProps) {
  const { t, locale: language } = useI18n()
  const locale = DATE_LOCALES[language]
  const [open, setOpen] = React.useState(false)
  
  // Convert Date to CalendarDate for react-aria-components
  const selectedDate = React.useMemo(() => {
    return date ? dateToCalendarDate(date) : undefined
  }, [date])

  // Disable past dates
  const todayDate = today(getLocalTimeZone())

  // Helper function to normalize date to YYYY-MM-DD string (ignoring timezone)
  const normalizeDateString = (d: Date): string => {
    // Use UTC methods to avoid timezone issues
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  // Function to check if a date should be unavailable
  const isDateUnavailable = (date: DateValue): boolean => {
    // Convert DateValue to CalendarDate if needed
    const calendarDate = date instanceof CalendarDate ? date : new CalendarDate(date.year, date.month, date.day)
    
    // Disable past dates
    if (calendarDate.compare(todayDate) < 0) {
      return true
    }
    
    // Create a normalized date string from the calendar date (YYYY-MM-DD)
    const dateStr = `${calendarDate.year}-${String(calendarDate.month).padStart(2, '0')}-${String(calendarDate.day).padStart(2, '0')}`
    
    // Check if date is in unavailableDates
    if (unavailableDates.some(d => normalizeDateString(d) === dateStr)) {
      return true
    }
    
    // If availableDates is provided, only allow those dates
    if (availableDates.length > 0) {
      const isAvailable = availableDates.some(d => normalizeDateString(d) === dateStr)
      return !isAvailable
    }
    
    // Check if in disabledDates
    if (disabledDates.some(d => normalizeDateString(d) === dateStr)) {
      return true
    }
    
    return false
  }

  const handleSelect = (value: DateValue | null) => {
    if (value) {
      // Convert DateValue (which can be CalendarDate or CalendarDateTime) to CalendarDate
      const calendarDate = value instanceof CalendarDate ? value : new CalendarDate(value.year, value.month, value.day)
      const dateObj = calendarDateToDate(calendarDate)
      onSelect?.(dateObj)
      setOpen(false)
    } else {
      onSelect?.(undefined)
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          aria-label={compact ? (date ? `${t("Date")} : ${format(date, "PPP", { locale })}` : t("Choisir une date")) : undefined}
          className={cn(
            "w-full justify-start text-start font-normal data-[state=open]:border-primary [&[data-state=open]>svg:last-child]:rotate-180",
            !date && "text-muted-foreground",
            compact && "h-11 min-w-0 gap-2 px-3",
            className
          )}
        >
          <CalendarIcon className={cn("h-4 w-4 shrink-0", compact ? date && "hidden" : "me-2")} />
          {date ? format(date, compact ? "dd/MM/yy" : "PPP", { locale }) : <span>{t(placeholder)}</span>}
          <ChevronDown className="ms-auto h-4 w-4 shrink-0 opacity-60 transition-transform duration-200" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto overflow-hidden rounded-xl border-stone-200 p-0 font-body shadow-xl" align="start" sideOffset={6}>
        <Calendar
          value={selectedDate}
          onChange={handleSelect}
          isDateUnavailable={isDateUnavailable}
          minValue={todayDate}
          className="date-picker p-4"
        />
      </PopoverContent>
    </Popover>
  )
}
