import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { coinsRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useCoinTransactionsQuery(customerId: string | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.coinTransactions(customerId ?? ''),
    queryFn: () => coinsRepository.getTransactions(customerId!),
    enabled: isFirebaseConfigured && Boolean(customerId),
  })
}

export function useHasClaimedDailyLoginQuery(customerId: string | undefined) {
  return useQuery({
    queryKey: ['coins', 'daily-login', customerId ?? ''],
    queryFn: () => coinsRepository.hasClaimedDailyLoginToday(customerId!),
    enabled: isFirebaseConfigured && Boolean(customerId),
  })
}
