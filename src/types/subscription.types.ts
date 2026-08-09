export type SubscriptionPlanId = 'starter' | 'growth' | 'premium'

export interface SubscriptionPlan {
  id: SubscriptionPlanId
  name: string
  priceInPaise: number
  billingCycle: 'monthly'
  features: string[]
}

export interface SellerSubscription {
  sellerId: string
  planId: SubscriptionPlanId
  status: 'active' | 'expired' | 'cancelled'
  startedAt: string
  expiresAt: string
  autoRenew: boolean
}

export interface SubscriptionInvoice {
  id: string
  sellerId: string
  planId: SubscriptionPlanId
  amountInPaise: number
  status: 'paid' | 'failed' | 'refunded'
  paidAt: string | null
  invoiceUrl: string | null
}
