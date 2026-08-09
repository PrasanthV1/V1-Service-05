import type { AppliedCoupon, CartItem, FulfilmentMethod, Shop } from '@types'
import { BUSINESS_RULES } from '@config/constants'
import { formatPaiseToRupees } from '@lib/format'

export interface OrderSummary {
  subtotalInPaise: number
  deliveryChargeInPaise: number
  taxInPaise: number
  discountInPaise: number
  totalInPaise: number
  meetsMinimumOrder: boolean
  amountNeededForMinimumInPaise: number
  labels: {
    subtotal: string
    deliveryCharge: string
    tax: string
    discount: string
    total: string
  }
}

export function computeCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.sellingPriceInPaise * item.quantity, 0)
}

export function computeCouponDiscount(coupon: AppliedCoupon | null): number {
  if (!coupon) return 0
  return coupon.discountAppliedInPaise
}

export function computeOrderSummary(
  items: CartItem[],
  shop: Shop | null,
  coupon: AppliedCoupon | null,
  fulfilmentMethod: FulfilmentMethod | null
): OrderSummary {
  const subtotalInPaise = computeCartSubtotal(items)
  const deliveryChargeInPaise =
    fulfilmentMethod === 'delivery' && shop ? shop.deliveryChargeInPaise : 0
  const taxInPaise = Math.round((subtotalInPaise * BUSINESS_RULES.taxRatePercent) / 100)
  const discountInPaise = computeCouponDiscount(coupon)
  const totalInPaise = Math.max(0, subtotalInPaise + deliveryChargeInPaise + taxInPaise - discountInPaise)

  const minimumOrderInPaise = shop?.minimumOrderInPaise ?? 0
  const meetsMinimumOrder = subtotalInPaise >= minimumOrderInPaise
  const amountNeededForMinimumInPaise = Math.max(0, minimumOrderInPaise - subtotalInPaise)

  return {
    subtotalInPaise,
    deliveryChargeInPaise,
    taxInPaise,
    discountInPaise,
    totalInPaise,
    meetsMinimumOrder,
    amountNeededForMinimumInPaise,
    labels: {
      subtotal: formatPaiseToRupees(subtotalInPaise),
      deliveryCharge: deliveryChargeInPaise === 0 ? 'Free' : formatPaiseToRupees(deliveryChargeInPaise),
      tax: formatPaiseToRupees(taxInPaise),
      discount: formatPaiseToRupees(discountInPaise),
      total: formatPaiseToRupees(totalInPaise),
    },
  }
}

export function computeAppliedCouponFromValidated(
  code: string,
  discountType: 'percentage' | 'flat',
  discountValue: number,
  maxDiscountInPaise: number | null,
  subtotalInPaise: number
): AppliedCoupon {
  const rawDiscount =
    discountType === 'percentage' ? Math.round((subtotalInPaise * discountValue) / 100) : discountValue

  const cappedDiscount =
    maxDiscountInPaise !== null ? Math.min(rawDiscount, maxDiscountInPaise) : rawDiscount

  return {
    code: code.trim().toUpperCase(),
    discountType,
    discountValue,
    discountAppliedInPaise: Math.min(cappedDiscount, subtotalInPaise),
  }
}
