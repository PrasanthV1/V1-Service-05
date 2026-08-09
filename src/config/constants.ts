import type { SubscriptionPlan } from '@types'

export const APP_NAME = 'V1 Service'
export const APP_TAGLINE = 'Groceries from shops you trust, ready for pickup or delivery.'

/** localStorage keys — prefixed to avoid collisions with any host page. */
export const STORAGE_KEYS = {
  authRememberMe: 'v1_auth_remember_me',
  themePreference: 'v1_theme_preference',
  recentSearches: 'v1_recent_searches',
  recentlyViewedProducts: 'v1_recently_viewed_products',
} as const

/** TanStack Query cache keys — centralized so invalidation is consistent. */
export const QUERY_KEYS = {
  currentUser: ['auth', 'current-user'],
  shop: (shopId: string) => ['shops', shopId],
  shopsNearby: (lat: number, lng: number) => ['shops', 'nearby', lat, lng],
  shopsVerified: ['shops', 'verified'],
  shopProducts: (shopId: string) => ['products', 'shop', shopId],
  shopReviews: (shopId: string) => ['reviews', 'shop', shopId],
  categoriesTopLevel: ['categories', 'top-level'],
  productsPopular: ['products', 'popular'],
  productsTrending: ['products', 'trending'],
  productsOnOffer: ['products', 'on-offer'],
  product: (productId: string) => ['products', productId],
  productReviews: (productId: string) => ['reviews', 'product', productId],
  productRelated: (productId: string) => ['products', 'related', productId],
  productsByShop: (shopId: string) => ['products', 'shop', shopId],
  cart: ['cart'],
  ordersCustomer: (customerId: string) => ['orders', 'customer', customerId],
  ordersSeller: (shopId: string) => ['orders', 'seller', shopId],
  coinWallet: (customerId: string) => ['coins', customerId],
  coinTransactions: (customerId: string) => ['coins', 'transactions', customerId],
  notifications: (userId: string) => ['notifications', userId],
} as const

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceInPaise: 9900,
    billingCycle: 'monthly',
    features: ['Unlimited products', 'Basic analytics', 'Standard support'],
  },
  {
    id: 'growth',
    name: 'Growth',
    priceInPaise: 19900,
    billingCycle: 'monthly',
    features: [
      'Everything in Starter',
      'Advanced analytics',
      'Priority listing',
      'Offer tools',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    priceInPaise: 39900,
    billingCycle: 'monthly',
    features: [
      'Everything in Growth',
      'Featured shop placement',
      'Premium badge',
      'Priority support',
      'Advanced insights',
    ],
  },
]

/**
 * Business rules that must hold everywhere in the app. V1 Service
 * takes zero commission — these constants exist so no future screen
 * "accidentally" adds a platform cut.
 */
export const BUSINESS_RULES = {
  platformCommissionPercent: 0,
  deliveryChargeOwnedBy: 'shop_owner' as const,
  codConfigurableByShop: true,
  /**
   * No per-shop or per-region tax configuration exists yet (not part
   * of the 16-phase roadmap). Kept at 0 and surfaced as an explicit
   * ₹0 "Tax" line in the order summary rather than hidden, so the
   * UI's total math is honest about what it is and isn't accounting
   * for. Wire this to real GST/tax settings before launch in a market
   * that requires it.
   */
  taxRatePercent: 0,
}

/**
 * V Coins loyalty program. Simple fixed-rate rules for v1 — no tiers,
 * no per-shop configuration. Purchase coins are earned on the order's
 * final payable total (after any coupon/coin discount already
 * applied), for both online and COD orders, since both represent a
 * completed sale from the loyalty program's point of view.
 */
export const V_COINS_RULES = {
  /** 1 coin = ₹0.10, i.e. redeeming 100 coins knocks ₹10 off an order. */
  coinValueInPaise: 10,
  /** Earn 1 coin per ₹10 (1000 paise) spent, rounded down. */
  purchaseCoinsPerPaise: (totalInPaise: number) => Math.floor(totalInPaise / 1000),
  dailyLoginReward: 10,
  referralRewardReferrer: 50,
  referralRewardReferee: 50,
  birthdayReward: 100,
  reviewReward: 20,
  /** Coins expire 1 year after being earned. */
  coinExpiryDays: 365,
}
