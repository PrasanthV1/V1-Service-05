import { useMemo, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@store'
import { coinsRepository } from '@services/repositories'
import { QUERY_KEYS, V_COINS_RULES } from '@config/constants'
import { ROUTES } from '@config/routes'
import { WalletView } from '../views/WalletView'
import { useCoinTransactionsQuery, useHasClaimedDailyLoginQuery } from './useWalletQueries'
import { mapTransactionToItemData } from '../presenters'

export function WalletContainer() {
  const user = useAuthStore((state) => state.user)
  const setUser = useAuthStore((state) => state.setUser)
  const queryClient = useQueryClient()

  const [justClaimedDailyLogin, setJustClaimedDailyLogin] = useState(false)

  const transactionsQuery = useCoinTransactionsQuery(user?.uid)
  const dailyLoginQuery = useHasClaimedDailyLoginQuery(user?.uid)

  const claimMutation = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('Not signed in')
      await coinsRepository.earn(user.uid, V_COINS_RULES.dailyLoginReward, 'daily_login')
    },
    onSuccess: () => {
      if (user?.role === 'customer') {
        setUser({ ...user, vCoinsBalance: user.vCoinsBalance + V_COINS_RULES.dailyLoginReward })
      }
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.coinTransactions(user?.uid ?? '') })
      queryClient.invalidateQueries({ queryKey: ['coins', 'daily-login', user?.uid ?? ''] })
      setJustClaimedDailyLogin(true)
      setTimeout(() => setJustClaimedDailyLogin(false), 1600)
    },
  })

  const transactions = useMemo(
    () => (transactionsQuery.data ?? []).map(mapTransactionToItemData),
    [transactionsQuery.data]
  )

  const referralLink = user
    ? `${window.location.origin}${ROUTES.registerCustomer}?ref=${user.uid}`
    : ''

  return (
    <WalletView
      balance={user?.role === 'customer' ? user.vCoinsBalance : 0}
      isLoading={transactionsQuery.isLoading}
      isError={transactionsQuery.isError}
      onRetry={() => transactionsQuery.refetch()}
      dailyLoginRewardAmount={V_COINS_RULES.dailyLoginReward}
      hasClaimedToday={dailyLoginQuery.data ?? false}
      onClaimDailyLogin={() => claimMutation.mutate()}
      isClaimingDailyLogin={claimMutation.isPending}
      justClaimedDailyLogin={justClaimedDailyLogin}
      referralLink={referralLink}
      referrerReward={V_COINS_RULES.referralRewardReferrer}
      refereeReward={V_COINS_RULES.referralRewardReferee}
      transactions={transactions}
      transactionsLoading={transactionsQuery.isLoading}
    />
  )
}
