import { collection, doc, getDocs, limit as fsLimit, orderBy, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import { db } from '@services/firebase'
import type { ShopReview } from '@types'

const SHOP_REVIEWS_COLLECTION = 'reviews_shops'

export const shopReviewsRepository = {
  async getByShop(shopId: string, maxResults = 20): Promise<ShopReview[]> {
    const q = query(
      collection(db, SHOP_REVIEWS_COLLECTION),
      where('shopId', '==', shopId),
      orderBy('createdAt', 'desc'),
      fsLimit(maxResults)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((d) => d.data() as ShopReview)
  },

  async reply(reviewId: string, replyText: string): Promise<void> {
    await updateDoc(doc(db, SHOP_REVIEWS_COLLECTION, reviewId), {
      sellerReply: replyText,
      sellerRepliedAt: serverTimestamp(),
    })
  },
}
