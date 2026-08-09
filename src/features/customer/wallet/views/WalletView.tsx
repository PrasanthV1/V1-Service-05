import { Coins } from 'lucide-react'
import { Skeleton } from '@components/ui'
import { EmptyState, ErrorState } from '@components/common'
import { CoinBalanceHero, DailyLoginCard, ReferralCard, TransactionItem } from '../components'
import type { CoinTransactionItemData } from '../presenters'

interface WalletViewProps {
  balance: number
  isLoading: boolean
  isError: boolean
  onRetry: () => void

  dailyLoginRewardAmount: number
  hasClaimedToday: boolean
  onClaimDailyLogin: () => void
  isClaimingDailyLogin: boolean
  justClaimedDailyLogin: boolean

  referralLink: string
  referrerReward: number
  refereeReward: number

  transactions: CoinTransactionItemData[]
  transactionsLoading: boolean
}

export function WalletView({
  balance,
  isLoading,
  isError,
  onRetry,
  dailyLoginRewardAmount,
  hasClaimedToday,
  onClaimDailyLogin,
  isClaimingDailyLogin,
  justClaimedDailyLogin,
  referralLink,
  referrerReward,
  refereeReward,
  transactions,
  transactionsLoading,
}: WalletViewProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-44 w-full rounded-3xl" />
        <Skeleton className="h-20 w-full rounded-2xl" />
        <Skeleton className="h-20 w-full rounded-2xl" />
      </div>
    )
  }

  if (isError) {
    return <ErrorState title="Couldn't load your V Coins" onRetry={onRetry} />
  }

  return (
    <div className="flex flex-col gap-5">
      <CoinBalanceHero balance={balance} />

      <DailyLoginCard
        rewardAmount={dailyLoginRewardAmount}
        alreadyClaimed={hasClaimedToday}
        onClaim={onClaimDailyLogin}
        isClaiming={isClaimingDailyLogin}
        justClaimed={justClaimedDailyLogin}
      />

      <ReferralCard referralLink={referralLink} referrerReward={referrerReward} refereeReward={refereeReward} />

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="mb-1 font-display text-sm font-semibold text-foreground">Coin History</h2>
        {transactionsLoading ? (
          <div className="flex flex-col gap-2 pt-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-xl" />
            ))}
          </div>
        ) : transactions.length === 0 ? (
          <EmptyState
            icon={<Coins className="h-8 w-8" />}
            title="No activity yet"
            description="Earn coins by shopping, logging in daily, or referring friends."
          />
        ) : (
          <div className="divide-y divide-border">
            {transactions.map((transaction) => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
