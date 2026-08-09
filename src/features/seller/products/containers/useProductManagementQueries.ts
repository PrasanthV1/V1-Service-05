import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { productsRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useSellerInventoryQuery(shopId: string | null | undefined) {
  return useQuery({
    queryKey: [...QUERY_KEYS.shopProducts(shopId ?? ''), 'all'],
    queryFn: () => productsRepository.getAllByShop(shopId!),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}

export function useSellerProductQuery(productId: string | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.product(productId ?? ''),
    queryFn: () => productsRepository.getById(productId!),
    enabled: isFirebaseConfigured && Boolean(productId),
  })
}
