import { useQuery } from '@tanstack/react-query'
import { ordersRepository, usersRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useSellerOrderQuery(orderId: string | undefined) {
  return useQuery({
    queryKey: ['orders', orderId ?? ''],
    queryFn: () => ordersRepository.getById(orderId!),
    enabled: isFirebaseConfigured && Boolean(orderId),
  })
}

export function useOrderCustomerQuery(customerId: string | undefined) {
  return useQuery({
    queryKey: ['users', customerId ?? ''],
    queryFn: () => usersRepository.getProfile(customerId!),
    enabled: isFirebaseConfigured && Boolean(customerId),
  })
}
