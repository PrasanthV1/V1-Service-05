export interface CartItem {
  productId: string
  shopId: string
  name: string
  imageUrl: string | null
  sellingPriceInPaise: number
  mrpInPaise: number
  quantity: number
  weight: string
  maxStock: number
}

export interface AppliedCoupon {
  code: string
  discountType: 'percentage' | 'flat'
  discountValue: number
  discountAppliedInPaise: number
}

/** A coupon record as configured by the shop owner (offer tools, Growth+ plan). */
export interface Coupon {
  code: string
  shopId: string
  discountType: 'percentage' | 'flat'
  discountValue: number
  minOrderInPaise: number
  maxDiscountInPaise: number | null
  validFrom: string
  validUntil: string
  isActive: boolean
}

/**
 * Cart is scoped to a single shop at a time (each shop sets its own
 * delivery charge / minimum order / COD policy, so mixing shops in
 * one cart would break the "shop owner controls everything" rule).
 */
export interface Cart {
  shopId: string | null
  items: CartItem[]
  coupon: AppliedCoupon | null
  fulfilmentMethod: 'pickup' | 'delivery' | null
}
