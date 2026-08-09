/**
 * V1 Service has exactly two roles. No admin, no delivery partner.
 */
export type UserRole = 'customer' | 'seller'

export type ShopVerificationStatus = 'pending' | 'verified' | 'rejected'

export interface BaseUser {
  uid: string
  email: string
  phone: string | null
  displayName: string
  photoURL: string | null
  role: UserRole
  createdAt: string
  updatedAt: string
}

export interface CustomerAddress {
  id: string
  label: 'Home' | 'Work' | 'Other'
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
  latitude: number
  longitude: number
  isDefault: boolean
}

export interface CustomerUser extends BaseUser {
  role: 'customer'
  addresses: CustomerAddress[]
  wishlistProductIds: string[]
  vCoinsBalance: number
}

export interface SellerUser extends BaseUser {
  role: 'seller'
  shopId: string | null
  shopVerificationStatus: ShopVerificationStatus
  subscriptionPlan: 'starter' | 'growth' | 'premium' | null
  subscriptionExpiresAt: string | null
}

export type AuthUser = CustomerUser | SellerUser

export interface AuthCredentials {
  email: string
  password: string
}

export interface RegisterPayload extends AuthCredentials {
  displayName: string
  phone: string
  role: UserRole
}
