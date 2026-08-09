import { collection, deleteDoc, doc, getDoc, getDocs, limit as fsLimit, orderBy, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore'
import { db } from '@services/firebase'
import type { Product } from '@types'

const PRODUCTS_COLLECTION = 'products'

export const productsRepository = {
  newId(): string {
    return doc(collection(db, PRODUCTS_COLLECTION)).id
  },

  async create(product: Product): Promise<void> {
    await setDoc(doc(db, PRODUCTS_COLLECTION, product.id), { ...product, updatedAt: serverTimestamp() })
  },

  async update(productId: string, updates: Partial<Product>): Promise<void> {
    await updateDoc(doc(db, PRODUCTS_COLLECTION, productId), { ...updates, updatedAt: serverTimestamp() })
  },

  async setActive(productId: string, isActive: boolean): Promise<void> {
    await updateDoc(doc(db, PRODUCTS_COLLECTION, productId), { isActive, updatedAt: serverTimestamp() })
  },

  /**
   * Hard-deletes the product document. Safe to do even after past
   * orders exist for it — OrderLineItem snapshots name/image/price at
   * the time of purchase, so historical orders don't depend on the
   * product doc still existing. Sellers who'd rather keep the listing
   * around but stop selling it should use `setActive(id, false)`
   * instead — the Inventory UI offers both.
   */
  async delete(productId: string): Promise<void> {
    await deleteDoc(doc(db, PRODUCTS_COLLECTION, productId))
  },

  async getById(productId: string): Promise<Product | null> {
    const snap = await getDoc(doc(db, PRODUCTS_COLLECTION, productId))
    return snap.exists() ? (snap.data() as Product) : null
  },

  /** All products for a shop regardless of active state — Inventory needs to see everything. */
  async getAllByShop(shopId: string): Promise<Product[]> {
    const q = query(collection(db, PRODUCTS_COLLECTION), where('shopId', '==', shopId))
    const snapshot = await getDocs(q)
    return snapshot.docs.map((d) => d.data() as Product)
  },

  /** All active products for a shop, optionally narrowed to one category. */
  async getByShop(shopId: string, categoryId?: string): Promise<Product[]> {
    const constraints = [
      where('shopId', '==', shopId),
      where('isActive', '==', true),
      ...(categoryId ? [where('categoryId', '==', categoryId)] : []),
    ]
    const q = query(collection(db, PRODUCTS_COLLECTION), ...constraints)
    const snapshot = await getDocs(q)
    return snapshot.docs.map((d) => d.data() as Product)
  },

  /** Other active products in the same category (and shop), for the "Related Products" rail. */
  async getRelated(product: Product, maxResults = 10): Promise<Product[]> {
    const q = query(
      collection(db, PRODUCTS_COLLECTION),
      where('shopId', '==', product.shopId),
      where('categoryId', '==', product.categoryId),
      where('isActive', '==', true),
      fsLimit(maxResults + 1)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs
      .map((d) => d.data() as Product)
      .filter((p) => p.id !== product.id)
      .slice(0, maxResults)
  },

  /** Highest-rated active products — proxy for "popular". */
  async getPopularProducts(maxResults = 12): Promise<Product[]> {
    const q = query(
      collection(db, PRODUCTS_COLLECTION),
      where('isActive', '==', true),
      orderBy('rating', 'desc'),
      fsLimit(maxResults)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => doc.data() as Product)
  },

  /** Most-reviewed active products — proxy for "trending" activity. */
  async getTrendingProducts(maxResults = 12): Promise<Product[]> {
    const q = query(
      collection(db, PRODUCTS_COLLECTION),
      where('isActive', '==', true),
      orderBy('totalReviews', 'desc'),
      fsLimit(maxResults)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => doc.data() as Product)
  },

  /** Active products currently carrying an offer. Expiry is filtered client-side. */
  async getOfferProducts(maxResults = 20): Promise<Product[]> {
    const q = query(
      collection(db, PRODUCTS_COLLECTION),
      where('isActive', '==', true),
      fsLimit(maxResults)
    )
    const snapshot = await getDocs(q)
    const now = Date.now()
    return snapshot.docs
      .map((doc) => doc.data() as Product)
      .filter((product) => product.offer && new Date(product.offer.validUntil).getTime() > now)
  },
}
