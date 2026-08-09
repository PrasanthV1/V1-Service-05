import { useEffect, useState } from 'react'
import { notificationsRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useUnreadNotificationsCount(userId: string | undefined): number {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isFirebaseConfigured || !userId) {
      setCount(0)
      return
    }
    const unsubscribe = notificationsRepository.subscribeByUser(userId, (notifications) => {
      setCount(notifications.filter((n) => !n.isRead).length)
    })
    return unsubscribe
  }, [userId])

  return count
}
