export type CoinEarnReason =
  | 'purchase'
  | 'daily_login'
  | 'referral'
  | 'offer'
  | 'birthday'
  | 'review'

export type CoinTransactionType = 'earned' | 'redeemed' | 'expired'

export interface CoinTransaction {
  id: string
  customerId: string
  type: CoinTransactionType
  amount: number
  reason: CoinEarnReason | 'redemption' | 'expiry'
  relatedOrderId: string | null
  expiresAt: string | null
  createdAt: string
}

export interface CoinWallet {
  customerId: string
  balance: number
  lifetimeEarned: number
  lifetimeRedeemed: number
}
