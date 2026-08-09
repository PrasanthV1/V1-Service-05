import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { NotificationCategory } from '@types'

interface NotificationPreferencesState {
  enabled: Record<NotificationCategory, boolean>
  toggle: (category: NotificationCategory) => void
}

/**
 * These toggles only control what's *shown* in the Notification
 * Center on this device — there's no push infrastructure (see Phase
 * 11's README note on FCM) to actually unsubscribe a device from a
 * category server-side. Treat this as an in-app filter, not a
 * guarantee that muted notifications stop arriving elsewhere.
 */
export const useNotificationPreferencesStore = create<NotificationPreferencesState>()(
  persist(
    (set, get) => ({
      enabled: { order: true, offer: true, system: true },
      toggle: (category) =>
        set({ enabled: { ...get().enabled, [category]: !get().enabled[category] } }),
    }),
    { name: 'v1_notification_preferences' }
  )
)
