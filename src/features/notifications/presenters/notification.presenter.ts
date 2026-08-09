import type { AppNotification, NotificationCategory } from '@types'
import { formatRelativeTime } from '@lib/format'

export interface NotificationItemData {
  id: string
  category: NotificationCategory
  title: string
  body: string
  isRead: boolean
  deepLink: string | null
  timeLabel: string
}

export function mapNotificationToItemData(notification: AppNotification): NotificationItemData {
  return {
    id: notification.id,
    category: notification.category,
    title: notification.title,
    body: notification.body,
    isRead: notification.isRead,
    deepLink: notification.deepLink,
    timeLabel: formatRelativeTime(notification.createdAt),
  }
}
