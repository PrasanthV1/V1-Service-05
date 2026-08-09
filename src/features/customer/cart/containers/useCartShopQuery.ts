import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { shopsRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useCartShopQuery(shopId: string | null) {
  return useQuery({
    queryKey: QUERY_KEYS.shop(shopId ?? ''),
    queryFn: () => shopsRepository.getById(shopId!),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}
