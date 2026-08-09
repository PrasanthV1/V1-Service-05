import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@config/constants'
import { productsRepository, productReviewsRepository, categoriesRepository } from '@services/repositories'
import { isFirebaseConfigured } from '@services/firebase'
import type { Product } from '@types'

export function useProductQuery(productId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.product(productId),
    queryFn: () => productsRepository.getById(productId),
    enabled: isFirebaseConfigured && Boolean(productId),
  })
}

export function useProductCategoryQuery(categoryId: string | undefined) {
  return useQuery({
    queryKey: ['categories', categoryId ?? ''],
    queryFn: () => categoriesRepository.getById(categoryId!),
    enabled: isFirebaseConfigured && Boolean(categoryId),
  })
}

export function useProductReviewsQuery(productId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.productReviews(productId),
    queryFn: () => productReviewsRepository.getByProduct(productId),
    enabled: isFirebaseConfigured && Boolean(productId),
  })
}

export function useRelatedProductsQuery(product: Product | null | undefined) {
  return useQuery({
    queryKey: QUERY_KEYS.productRelated(product?.id ?? ''),
    queryFn: () => productsRepository.getRelated(product!),
    enabled: isFirebaseConfigured && Boolean(product),
  })
}
