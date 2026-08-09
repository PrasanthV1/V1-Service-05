import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { shopsRepository, ordersRepository, productsRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useSellerShopQuery(shopId: string | null | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.shop(shopId ?? ''),
    queryFn: () => shopsRepository.getById(shopId!),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}

export function useSellerOrdersQuery(shopId: string | null | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.ordersSeller(shopId ?? ''),
    queryFn: () => ordersRepository.getByShop(shopId!),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}

export function useSellerProductsQuery(shopId: string | null | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.shopProducts(shopId ?? ''),
    queryFn: () => productsRepository.getByShop(shopId!),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}
