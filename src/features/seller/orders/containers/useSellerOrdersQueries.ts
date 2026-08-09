import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { ordersRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useSellerOrdersManagementQuery(shopId: string | null | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.ordersSeller(shopId ?? ''),
    queryFn: () => ordersRepository.getByShop(shopId!),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}
