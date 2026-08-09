import { arrayRemove, arrayUnion, doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import { db } from '@services/firebase'
import type { AuthUser, CustomerAddress, CustomerUser, RegisterPayload, SellerUser, Shop, SubscriptionPlanId } from '@types'

const USERS_COLLECTION = 'users'
const SHOPS_COLLECTION = 'shops'

export const usersRepository = {
  async getProfile(uid: string): Promise<AuthUser | null> {
    if (!db) return null
    const snap = await getDoc(doc(db, USERS_COLLECTION, uid))
    return snap.exists() ? (snap.data() as AuthUser) : null
  },

  async updateSubscriptionInfo(uid: string, planId: SubscriptionPlanId, expiresAt: string): Promise<void> {
    if (!db) return
    await updateDoc(doc(db, USERS_COLLECTION, uid), {
      subscriptionPlan: planId,
      subscriptionExpiresAt: expiresAt,
      updatedAt: serverTimestamp(),
    })
  },

  async setWishlisted(uid: string, productId: string, wishlisted: boolean): Promise<void> {
    if (!db) return
    await updateDoc(doc(db, USERS_COLLECTION, uid), {
      wishlistProductIds: wishlisted ? arrayUnion(productId) : arrayRemove(productId),
      updatedAt: serverTimestamp(),
    })
  },

  /**
   * Addresses are stored as a full array on the user doc rather than a
   * subcollection — customers rarely have more than a handful, so the
   * simplicity of one document write per change outweighs subcollection
   * query flexibility here. Callers pass the complete next array
   * (add/edit/delete/set-default are all just array transforms).
   */
  async updateAddresses(uid: string, addresses: CustomerAddress[]): Promise<void> {
    if (!db) return
    await updateDoc(doc(db, USERS_COLLECTION, uid), {
      addresses,
      updatedAt: serverTimestamp(),
    })
  },

  async createCustomerProfile(uid: string, payload: RegisterPayload): Promise<CustomerUser> {
    const profile: CustomerUser = {
      uid,
      email: payload.email,
      phone: payload.phone,
      displayName: payload.displayName,
      photoURL: null,
      role: 'customer',
      addresses: [],
      wishlistProductIds: [],
      vCoinsBalance: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    if (!db) return profile
    await setDoc(doc(db, USERS_COLLECTION, uid), { ...profile, updatedAt: serverTimestamp() })
    return profile
  },

  /**
   * Seller signup also creates a minimal `shops/{shopId}` document in
   * `pending` verification, since `shopVerificationStatus` on the user
   * profile is meaningless without a shop to verify. Full shop details
   * (address, hours, delivery radius, etc.) are filled in during Shop
   * Profile setup (Phase 12) — this just reserves the record.
   */
  async createSellerProfile(
    uid: string,
    payload: RegisterPayload & { shopName: string }
  ): Promise<SellerUser> {
    const shopRef = doc(db, SHOPS_COLLECTION, `shop_${uid}`)
    const nowIso = new Date().toISOString()

    const shop: Shop = {
      id: shopRef.id,
      ownerId: uid,
      name: payload.shopName,
      slug: slugify(payload.shopName),
      logoUrl: null,
      bannerUrl: null,
      about: '',
      location: { address: '', city: '', state: '', pincode: '', latitude: 0, longitude: 0 },
      phone: payload.phone,
      whatsapp: null,
      businessHours: [],
      holidays: [],
      pickupAvailable: true,
      deliveryAvailable: false,
      deliveryRadiusKm: 0,
      deliveryChargeInPaise: 0,
      minimumOrderInPaise: 0,
      codEnabled: false,
      categoryIds: [],
      rating: 0,
      totalReviews: 0,
      ratingBreakdown: { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 },
      verificationStatus: 'pending',
      subscriptionPlan: null,
      isFeatured: false,
      createdAt: nowIso,
      updatedAt: nowIso,
    }

    const profile: SellerUser = {
      uid,
      email: payload.email,
      phone: payload.phone,
      displayName: payload.displayName,
      photoURL: null,
      role: 'seller',
      shopId: shop.id,
      shopVerificationStatus: 'pending',
      subscriptionPlan: null,
      subscriptionExpiresAt: null,
      createdAt: nowIso,
      updatedAt: nowIso,
    }

    if (!db) return profile
    await setDoc(shopRef, { ...shop, updatedAt: serverTimestamp() })
    await setDoc(doc(db, USERS_COLLECTION, uid), { ...profile, updatedAt: serverTimestamp() })
    return profile
  },
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
