import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { shopsRepository, shopReviewsRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export function useEditableShopQuery(shopId: string | null | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.shop(shopId ?? ''),
    queryFn: () => shopsRepository.getById(shopId!),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}

export function useShopProfileReviewsQuery(shopId: string | null | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.shopReviews(shopId ?? ''),
    queryFn: () => shopReviewsRepository.getByShop(shopId!),
    enabled: isFirebaseConfigured && Boolean(shopId),
  })
}
