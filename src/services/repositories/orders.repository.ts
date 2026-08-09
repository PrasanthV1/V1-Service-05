import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '@services/firebase'
import type { Order, OrderStatus, OrderStatusEvent } from '@types'

const ORDERS_COLLECTION = 'orders'

export const ordersRepository = {
  newId(): string {
    return doc(collection(db, ORDERS_COLLECTION)).id
  },

  async create(order: Order): Promise<void> {
    await setDoc(doc(db, ORDERS_COLLECTION, order.id), { ...order, updatedAt: serverTimestamp() })
  },

  /**
   * Seller-side status transition (accept → preparing → ready/out for
   * delivery → completed, or cancel). Callers compute the new status,
   * the appended statusHistory entry, and any extra fields (pickup
   * OTP, pickupVerifiedAt) — this method is pure I/O, no business
   * rules, so the transition logic stays testable in the presenter.
   */
  async updateStatus(
    orderId: string,
    newStatus: OrderStatus,
    statusHistory: OrderStatusEvent[],
    extraFields: Partial<Order> = {}
  ): Promise<void> {
    await updateDoc(doc(db, ORDERS_COLLECTION, orderId), {
      status: newStatus,
      statusHistory,
      ...extraFields,
      updatedAt: serverTimestamp(),
    })
  },

  async getById(orderId: string): Promise<Order | null> {
    const snap = await getDoc(doc(db, ORDERS_COLLECTION, orderId))
    return snap.exists() ? (snap.data() as Order) : null
  },

  async getByCustomer(customerId: string, maxResults = 50): Promise<Order[]> {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where('customerId', '==', customerId),
      orderBy('createdAt', 'desc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.slice(0, maxResults).map((d) => d.data() as Order)
  },

  async getByShop(shopId: string, maxResults = 100): Promise<Order[]> {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where('shopId', '==', shopId),
      orderBy('createdAt', 'desc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.slice(0, maxResults).map((d) => d.data() as Order)
  },

  /**
   * Live subscription for the Order Details / tracking screen — status
   * updates from the seller (accepted → preparing → ready, etc.) show
   * up without the customer needing to refresh. Returns an unsubscribe
   * function; callers must call it on unmount.
   */
  subscribeById(orderId: string, onChange: (order: Order | null) => void): () => void {
    return onSnapshot(doc(db, ORDERS_COLLECTION, orderId), (snap) => {
      onChange(snap.exists() ? (snap.data() as Order) : null)
    })
  },
}
