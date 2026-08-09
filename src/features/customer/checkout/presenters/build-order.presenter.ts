import type {
  AppliedCoupon,
  CartItem,
  CustomerAddress,
  FulfilmentMethod,
  Order,
  OrderLineItem,
  PaymentMethod,
  Shop,
} from '@types'
import { computeOrderSummary } from '@features/customer/cart/presenters'

function generateOrderNumber(): string {
  const datePart = new Date()
    .toISOString()
    .slice(2, 10)
    .replace(/-/g, '')
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `V1-${datePart}-${randomPart}`
}

interface BuildOrderInput {
  customerId: string
  shop: Shop
  items: CartItem[]
  coupon: AppliedCoupon | null
  fulfilmentMethod: FulfilmentMethod
  deliveryAddress: CustomerAddress | null
  paymentMethod: PaymentMethod
  paymentStatus: 'paid' | 'pending'
  coinsRedeemed?: number
  coinsDiscountInPaise?: number
}

export function buildOrderFromCart(input: BuildOrderInput): Order {
  const summary = computeOrderSummary(input.items, input.shop, input.coupon, input.fulfilmentMethod)
  const nowIso = new Date().toISOString()
  const orderId = crypto.randomUUID()
  const coinsDiscountInPaise = input.coinsDiscountInPaise ?? 0

  const lineItems: OrderLineItem[] = input.items.map((item) => ({
    productId: item.productId,
    name: item.name,
    imageUrl: item.imageUrl,
    quantity: item.quantity,
    unitPriceInPaise: item.sellingPriceInPaise,
    totalPriceInPaise: item.sellingPriceInPaise * item.quantity,
    weight: item.weight,
  }))

  return {
    id: orderId,
    orderNumber: generateOrderNumber(),
    customerId: input.customerId,
    shopId: input.shop.id,
    shopName: input.shop.name,

    items: lineItems,
    subtotalInPaise: summary.subtotalInPaise,
    deliveryChargeInPaise: summary.deliveryChargeInPaise,
    taxInPaise: summary.taxInPaise,
    discountInPaise: summary.discountInPaise + coinsDiscountInPaise,
    coinsRedeemed: input.coinsRedeemed ?? 0,
    totalInPaise: Math.max(0, summary.totalInPaise - coinsDiscountInPaise),

    fulfilmentMethod: input.fulfilmentMethod,
    deliveryAddress:
      input.fulfilmentMethod === 'delivery' && input.deliveryAddress
        ? {
            line1: input.deliveryAddress.line1,
            line2: input.deliveryAddress.line2,
            city: input.deliveryAddress.city,
            pincode: input.deliveryAddress.pincode,
            latitude: input.deliveryAddress.latitude,
            longitude: input.deliveryAddress.longitude,
          }
        : null,

    pickupOtp: null,
    pickupVerifiedAt: null,

    paymentMethod: input.paymentMethod,
    paymentStatus: input.paymentStatus,

    status: 'placed',
    statusHistory: [{ status: 'placed', timestamp: nowIso }],

    customerRatingGiven: false,

    createdAt: nowIso,
    updatedAt: nowIso,
  }
}
