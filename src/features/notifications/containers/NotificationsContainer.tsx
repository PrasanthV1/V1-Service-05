import { useEffect, useMemo, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useAuthStore, useNotificationPreferencesStore } from '@store'
import { notificationsRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'
import type { AppNotification } from '@types'
import { NotificationsView } from '../views/NotificationsView'
import { mapNotificationToItemData, type NotificationItemData } from '../presenters'

export function NotificationsContainer() {
  const user = useAuthStore((state) => state.user)
  const preferences = useNotificationPreferencesStore((state) => state.enabled)
  const togglePreference = useNotificationPreferencesStore((state) => state.toggle)

  const [rawNotifications, setRawNotifications] = useState<AppNotification[] | undefined>(undefined)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    if (!isFirebaseConfigured || !user) {
      setRawNotifications([])
      return
    }
    setRawNotifications(undefined)
    const unsubscribe = notificationsRepository.subscribeByUser(user.uid, setRawNotifications)
    return unsubscribe
  }, [user])

  const markAllReadMutation = useMutation({
    mutationFn: async () => {
      if (!user) return
      await notificationsRepository.markAllAsRead(user.uid)
    },
  })

  const notifications = useMemo(() => {
    const mapped = (rawNotifications ?? []).map(mapNotificationToItemData)
    return mapped.filter((n) => preferences[n.category])
  }, [rawNotifications, preferences])

  const unreadCount = notifications.filter((n) => !n.isRead).length

  function handleOpenNotification(notification: NotificationItemData) {
    if (!notification.isRead) {
      notificationsRepository.markAsRead(notification.id).catch(() => {})
    }
  }

  return (
    <NotificationsView
      isLoading={rawNotifications === undefined}
      isError={false}
      onRetry={() => {}}
      notifications={notifications}
      unreadCount={unreadCount}
      onOpenNotification={handleOpenNotification}
      onMarkAllAsRead={() => markAllReadMutation.mutate()}
      isMarkingAllRead={markAllReadMutation.isPending}
      showSettings={showSettings}
      onToggleSettings={() => setShowSettings((v) => !v)}
      preferences={preferences}
      onTogglePreference={togglePreference}
    />
  )
}
