export type NotificationCategory = 'order' | 'offer' | 'system'

export interface AppNotification {
  id: string
  userId: string
  category: NotificationCategory
  title: string
  body: string
  isRead: boolean
  deepLink: string | null
  createdAt: string
}
