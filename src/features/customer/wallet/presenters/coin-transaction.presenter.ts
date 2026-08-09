import type { CoinTransaction } from '@types'
import { formatRelativeTime } from '@lib/format'

const REASON_LABEL: Record<CoinTransaction['reason'], string> = {
  purchase: 'Order purchase',
  daily_login: 'Daily login bonus',
  referral: 'Referral bonus',
  offer: 'Special offer',
  birthday: 'Birthday reward',
  review: 'Review reward',
  redemption: 'Redeemed at checkout',
  expiry: 'Coins expired',
}

export interface CoinTransactionItemData {
  id: string
  label: string
  amount: number
  isCredit: boolean
  timeLabel: string
}

export function mapTransactionToItemData(transaction: CoinTransaction): CoinTransactionItemData {
  return {
    id: transaction.id,
    label: REASON_LABEL[transaction.reason],
    amount: transaction.amount,
    isCredit: transaction.type === 'earned',
    timeLabel: formatRelativeTime(transaction.createdAt),
  }
}
