import {
  collection,
  doc,
  getDocs,
  limit as fsLimit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { db } from '@services/firebase'
import type { AppNotification } from '@types'

const NOTIFICATIONS_COLLECTION = 'notifications'

export const notificationsRepository = {
  newId(): string {
    return doc(collection(db, NOTIFICATIONS_COLLECTION)).id
  },

  async create(notification: AppNotification): Promise<void> {
    await setDoc(doc(db, NOTIFICATIONS_COLLECTION, notification.id), notification)
  },

  async getByUser(userId: string, maxResults = 50): Promise<AppNotification[]> {
    const q = query(
      collection(db, NOTIFICATIONS_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      fsLimit(maxResults)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((d) => d.data() as AppNotification)
  },

  /** Live-subscribes to a user's notifications — powers the unread bell badge and the Notification Center list. */
  subscribeByUser(userId: string, onChange: (notifications: AppNotification[]) => void, maxResults = 50): () => void {
    const q = query(
      collection(db, NOTIFICATIONS_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      fsLimit(maxResults)
    )
    return onSnapshot(q, (snapshot) => {
      onChange(snapshot.docs.map((d) => d.data() as AppNotification))
    })
  },

  async markAsRead(notificationId: string): Promise<void> {
    await updateDoc(doc(db, NOTIFICATIONS_COLLECTION, notificationId), { isRead: true })
  },

  async markAllAsRead(userId: string): Promise<void> {
    const q = query(
      collection(db, NOTIFICATIONS_COLLECTION),
      where('userId', '==', userId),
      where('isRead', '==', false)
    )
    const snapshot = await getDocs(q)
    if (snapshot.empty) return

    const batch = writeBatch(db)
    for (const docSnap of snapshot.docs) batch.update(docSnap.ref, { isRead: true })
    await batch.commit()
  },
}
