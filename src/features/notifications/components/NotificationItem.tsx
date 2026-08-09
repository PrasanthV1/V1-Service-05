import { Link } from 'react-router-dom'
import { Package, Tag, Info } from 'lucide-react'
import { cn } from '@lib/utils'
import type { NotificationItemData } from '../presenters'

const CATEGORY_ICON = { order: Package, offer: Tag, system: Info } as const
const CATEGORY_TONE = {
  order: 'bg-basil-50 text-primary',
  offer: 'bg-papaya-50 text-accent',
  system: 'bg-secondary text-muted-foreground',
} as const

interface NotificationItemProps {
  notification: NotificationItemData
  onOpen: () => void
}

export function NotificationItem({ notification, onOpen }: NotificationItemProps) {
  const Icon = CATEGORY_ICON[notification.category]
  const content = (
    <div
      className={cn(
        'flex items-start gap-3 rounded-2xl px-3 py-3 transition-colors',
        !notification.isRead && 'bg-basil-50/50'
      )}
    >
      <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-full', CATEGORY_TONE[notification.category])}>
        <Icon className="h-4.5 w-4.5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          {!notification.isRead && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />}
          <p className="truncate font-display text-sm font-semibold text-foreground">{notification.title}</p>
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">{notification.body}</p>
        <p className="mt-1 text-xs text-muted-foreground">{notification.timeLabel}</p>
      </div>
    </div>
  )

  if (notification.deepLink) {
    return (
      <Link to={notification.deepLink} onClick={onOpen} className="block hover:bg-secondary rounded-2xl">
        {content}
      </Link>
    )
  }

  return (
    <button onClick={onOpen} className="block w-full text-left hover:bg-secondary rounded-2xl">
      {content}
    </button>
  )
}
