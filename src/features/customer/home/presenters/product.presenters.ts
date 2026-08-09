import type { Product } from '@types'
import { formatDiscountPercent } from '@lib/format'

export interface ProductCardData {
  id: string
  shopId: string
  name: string
  imageUrl: string | null
  mrpInPaise: number
  sellingPriceInPaise: number
  discountPercent: number
  weight: string
  rating: number
  totalReviews: number
  inStock: boolean
}

export function mapProductToCardData(product: Product): ProductCardData {
  return {
    id: product.id,
    shopId: product.shopId,
    name: product.name,
    imageUrl: product.images[0] ?? null,
    mrpInPaise: product.mrpInPaise,
    sellingPriceInPaise: product.sellingPriceInPaise,
    discountPercent: formatDiscountPercent(product.mrpInPaise, product.sellingPriceInPaise),
    weight: product.weight,
    rating: product.rating,
    totalReviews: product.totalReviews,
    inStock: product.stockQuantity > 0,
  }
}
