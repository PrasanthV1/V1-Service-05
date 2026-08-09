import { collection, getDocs, limit as fsLimit, orderBy, query, where } from 'firebase/firestore'
import { db } from '@services/firebase'
import type { ProductReview } from '@types'

const PRODUCT_REVIEWS_COLLECTION = 'reviews_products'

export const productReviewsRepository = {
  async getByProduct(productId: string, maxResults = 20): Promise<ProductReview[]> {
    const q = query(
      collection(db, PRODUCT_REVIEWS_COLLECTION),
      where('productId', '==', productId),
      orderBy('createdAt', 'desc'),
      fsLimit(maxResults)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((d) => d.data() as ProductReview)
  },
}
