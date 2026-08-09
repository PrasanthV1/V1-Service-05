export type OrderStatus =
  | 'placed'
  | 'accepted'
  | 'preparing'
  | 'ready_for_pickup'
  | 'out_for_delivery'
  | 'completed'
  | 'cancelled'

export type FulfilmentMethod = 'pickup' | 'delivery'

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'wallet' | 'cod'

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface OrderLineItem {
  productId: string
  name: string
  imageUrl: string | null
  quantity: number
  unitPriceInPaise: number
  totalPriceInPaise: number
  weight: string
}

export interface OrderStatusEvent {
  status: OrderStatus
  timestamp: string
  note?: string
}

export interface Order {
  id: string
  orderNumber: string // human-readable, shown to customer & seller
  customerId: string
  shopId: string
  shopName: string

  items: OrderLineItem[]
  subtotalInPaise: number
  deliveryChargeInPaise: number
  taxInPaise: number
  discountInPaise: number
  coinsRedeemed: number
  totalInPaise: number

  fulfilmentMethod: FulfilmentMethod
  deliveryAddress: {
    line1: string
    line2?: string
    city: string
    pincode: string
    latitude: number
    longitude: number
  } | null

  pickupOtp: string | null // generated when marked "ready for pickup"
  pickupVerifiedAt: string | null

  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus

  status: OrderStatus
  statusHistory: OrderStatusEvent[]

  customerRatingGiven: boolean

  createdAt: string
  updatedAt: string
}
