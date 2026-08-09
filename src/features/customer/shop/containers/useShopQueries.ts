import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { shopsRepository, productsRepository, shopReviewsRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useShopQuery(shopId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.shop(shopId),
    queryFn: () => shopsRepository.getById(shopId),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}

export function useShopProductsQuery(shopId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.shopProducts(shopId),
    queryFn: () => productsRepository.getByShop(shopId),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}

export function useShopReviewsQuery(shopId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.shopReviews(shopId),
    queryFn: () => shopReviewsRepository.getByShop(shopId),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}
