import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit as fsLimit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '@services/firebase'
import type { Shop } from '@types'

const SHOPS_COLLECTION = 'shops'

/**
 * Firestore has no native geo-radius query without a geohash scheme
 * (e.g. geofirestore). For V1, "nearby" fetches verified shops and
 * lets the caller sort/filter by client-computed distance (see
 * presenters/home.presenters.ts -> computeDistanceKm). This is fine
 * at city-neighborhood scale; swap for a geohash index if the shop
 * count grows large enough that fetching-then-filtering gets slow.
 */
export const shopsRepository = {
  async getById(shopId: string): Promise<Shop | null> {
    const snap = await getDoc(doc(db, SHOPS_COLLECTION, shopId))
    return snap.exists() ? (snap.data() as Shop) : null
  },

  async update(shopId: string, updates: Partial<Shop>): Promise<void> {
    await updateDoc(doc(db, SHOPS_COLLECTION, shopId), { ...updates, updatedAt: serverTimestamp() })
  },

  async getVerifiedShops(maxResults = 30): Promise<Shop[]> {
    const q = query(
      collection(db, SHOPS_COLLECTION),
      where('verificationStatus', '==', 'verified'),
      orderBy('rating', 'desc'),
      fsLimit(maxResults)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => doc.data() as Shop)
  },

  async getFeaturedShops(maxResults = 10): Promise<Shop[]> {
    const q = query(
      collection(db, SHOPS_COLLECTION),
      where('verificationStatus', '==', 'verified'),
      where('isFeatured', '==', true),
      fsLimit(maxResults)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => doc.data() as Shop)
  },
}
