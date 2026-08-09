import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { productsRepository, shopsRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'

export { useTopLevelCategoriesQuery } from '@hooks'

const commonOptions = { enabled: isFirebaseConfigured }

export function useVerifiedShopsQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.shopsVerified,
    queryFn: () => shopsRepository.getVerifiedShops(),
    ...commonOptions,
  })
}

export function usePopularProductsQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.productsPopular,
    queryFn: () => productsRepository.getPopularProducts(),
    ...commonOptions,
  })
}

export function useTrendingProductsQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.productsTrending,
    queryFn: () => productsRepository.getTrendingProducts(),
    ...commonOptions,
  })
}

export function useOfferProductsQuery() {
  return useQuery({
    queryKey: QUERY_KEYS.productsOnOffer,
    queryFn: () => productsRepository.getOfferProducts(),
    ...commonOptions,
  })
}
