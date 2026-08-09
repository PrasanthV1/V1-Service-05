export interface BusinessHours {
  day: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'
  isOpen: boolean
  openTime: string // "09:00"
  closeTime: string // "21:00"
}

export interface ShopHoliday {
  date: string // ISO date
  reason?: string
}

export interface ShopLocation {
  address: string
  city: string
  state: string
  pincode: string
  latitude: number
  longitude: number
}

export interface Shop {
  id: string
  ownerId: string
  name: string
  slug: string
  logoUrl: string | null
  bannerUrl: string | null
  about: string
  location: ShopLocation
  phone: string
  whatsapp: string | null
  businessHours: BusinessHours[]
  holidays: ShopHoliday[]

  pickupAvailable: boolean
  deliveryAvailable: boolean
  deliveryRadiusKm: number
  deliveryChargeInPaise: number
  minimumOrderInPaise: number
  codEnabled: boolean

  categoryIds: string[]
  rating: number
  totalReviews: number
  ratingBreakdown: Record<'5' | '4' | '3' | '2' | '1', number>

  verificationStatus: 'pending' | 'verified' | 'rejected'
  subscriptionPlan: 'starter' | 'growth' | 'premium' | null
  isFeatured: boolean

  createdAt: string
  updatedAt: string
}

export interface ShopReview {
  id: string
  shopId: string
  customerId: string
  customerName: string
  customerPhotoUrl: string | null
  rating: 1 | 2 | 3 | 4 | 5
  comment: string
  sellerReply: string | null
  sellerRepliedAt: string | null
  createdAt: string
}

/** Derived, computed client-side by a presenter — never stored as-is. */
export interface ShopOpenState {
  isOpenNow: boolean
  label: string // "Open until 9:00 PM" | "Closed · Opens 9:00 AM Tue"
}
