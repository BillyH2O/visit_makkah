import { FOLLOW_UP_STATUSES, type FollowUpStatus } from '@/lib/follow-up'
import { cn } from '@/lib/utils'

export default function StatusBadge({ status, className }: { status: FollowUpStatus; className?: string }) {
  const config = FOLLOW_UP_STATUSES.find((item) => item.value === status)
  return (
    <span className={cn('inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold', config?.className, className)}>
      {config?.label}
    </span>
  )
}
