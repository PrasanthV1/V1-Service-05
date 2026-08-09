import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { ordersRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'
import type { Order } from '@types'

export function useCustomerOrdersQuery(customerId: string | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.ordersCustomer(customerId ?? ''),
    queryFn: () => ordersRepository.getByCustomer(customerId!),
    enabled: isFirebaseConfigured && Boolean(customerId),
  })
}

/**
 * Live-subscribes to a single order so status changes made by the
 * seller (accept → preparing → ready, etc.) appear without a refresh.
 */
export function useOrderTracking(orderId: string | undefined) {
  const [order, setOrder] = useState<Order | null | undefined>(undefined)

  useEffect(() => {
    if (!isFirebaseConfigured || !orderId) {
      setOrder(null)
      return
    }
    setOrder(undefined)
    const unsubscribe = ordersRepository.subscribeById(orderId, setOrder)
    return unsubscribe
  }, [orderId])

  return {
    order: order ?? null,
    isLoading: order === undefined,
  }
}
