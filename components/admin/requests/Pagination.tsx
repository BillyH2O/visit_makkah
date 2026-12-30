import { ChevronLeft, ChevronRight } from 'lucide-react'

type Props = { page: number; pageCount: number; total: number; pageSize: number; onChange: (page: number) => void }

const arrowClass =
  'flex h-11 w-11 items-center justify-center rounded-lg border border-stone-300 bg-white text-ink transition-colors hover:border-primary disabled:opacity-40 disabled:hover:border-stone-300'

export default function Pagination({ page, pageCount, total, pageSize, onChange }: Props) {
  if (pageCount <= 1) return null
  const first = (page - 1) * pageSize + 1
  return (
    <nav aria-label="Pages du suivi clients" className="mt-4 flex items-center justify-between gap-4 text-sm text-stone-600">
      <p className="tabular-nums">
        {first} à {Math.min(first + pageSize - 1, total)} sur {total}
      </p>
      <div className="flex items-center gap-3">
        <button type="button" aria-label="Page précédente" disabled={page <= 1} onClick={() => onChange(page - 1)} className={arrowClass}>
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <span aria-live="polite" className="font-medium tabular-nums text-ink">
          Page {page} / {pageCount}
        </span>
        <button type="button" aria-label="Page suivante" disabled={page >= pageCount} onClick={() => onChange(page + 1)} className={arrowClass}>
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </nav>
  )
}
