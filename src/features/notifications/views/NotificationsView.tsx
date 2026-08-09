import { Bell, Settings2, CheckCheck } from 'lucide-react'
import { Skeleton, Button } from '@components/ui'
import { EmptyState, ErrorState } from '@components/common'
import type { NotificationCategory } from '@types'
import { NotificationItem, NotificationSettings } from '../components'
import type { NotificationItemData } from '../presenters'

interface NotificationsViewProps {
  isLoading: boolean
  isError: boolean
  onRetry: () => void

  notifications: NotificationItemData[]
  unreadCount: number
  onOpenNotification: (notification: NotificationItemData) => void
  onMarkAllAsRead: () => void
  isMarkingAllRead: boolean

  showSettings: boolean
  onToggleSettings: () => void
  preferences: Record<NotificationCategory, boolean>
  onTogglePreference: (category: NotificationCategory) => void
}

export function NotificationsView({
  isLoading,
  isError,
  onRetry,
  notifications,
  unreadCount,
  onOpenNotification,
  onMarkAllAsRead,
  isMarkingAllRead,
  showSettings,
  onToggleSettings,
  preferences,
  onTogglePreference,
}: NotificationsViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-lg font-bold text-foreground">Notifications</h1>
          {unreadCount > 0 && <p className="text-sm text-muted-foreground">{unreadCount} unread</p>}
        </div>
        <div className="flex items-center gap-1">
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={onMarkAllAsRead} isLoading={isMarkingAllRead}>
              <CheckCheck className="h-4 w-4" />
              Mark all read
            </Button>
          )}
          <button
            onClick={onToggleSettings}
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
            aria-label="Notification settings"
          >
            <Settings2 className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {showSettings && <NotificationSettings enabled={preferences} onToggle={onTogglePreference} />}

      {isLoading ? (
        <div className="flex flex-col gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState title="Couldn't load notifications" onRetry={onRetry} />
      ) : notifications.length === 0 ? (
        <EmptyState icon={<Bell className="h-8 w-8" />} title="No notifications" description="You're all caught up." />
      ) : (
        <div className="flex flex-col gap-1">
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onOpen={() => onOpenNotification(notification)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
