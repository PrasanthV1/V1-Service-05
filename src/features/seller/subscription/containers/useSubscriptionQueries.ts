import { useQuery } from '@tanstack/react-query'
import { subscriptionsRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useCurrentSubscriptionQuery(sellerId: string | null | undefined) {
  return useQuery({
    queryKey: ['subscription', sellerId ?? ''],
    queryFn: () => subscriptionsRepository.getCurrent(sellerId!),
    enabled: isFirebaseConfigured && Boolean(sellerId),
  })
}

export function useSubscriptionInvoicesQuery(sellerId: string | null | undefined) {
  return useQuery({
    queryKey: ['subscription', 'invoices', sellerId ?? ''],
    queryFn: () => subscriptionsRepository.getInvoices(sellerId!),
    enabled: isFirebaseConfigured && Boolean(sellerId),
  })
}
