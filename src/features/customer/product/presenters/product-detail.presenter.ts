import type { Product, ProductReview, Category } from '@types'
import { formatDiscountPercent, formatPaiseToRupees, formatRelativeTime } from '@lib/format'

export interface ProductDetailData {
  id: string
  shopId: string
  name: string
  description: string
  images: string[]
  categoryName: string
  brand: string | null
  weight: string
  sku: string

  mrpLabel: string
  sellingPriceLabel: string
  discountPercent: number
  isOnOffer: boolean

  stockQuantity: number
  stockLabel: string
  inStock: boolean

  rating: number
  totalReviews: number
}

export function mapProductToDetailData(
  product: Product,
  category: Category | undefined
): ProductDetailData {
  const discountPercent = formatDiscountPercent(product.mrpInPaise, product.sellingPriceInPaise)
  const inStock = product.stockQuantity > 0

  let stockLabel = 'In stock'
  if (!inStock) stockLabel = 'Out of stock'
  else if (product.stockQuantity <= 5) stockLabel = `Only ${product.stockQuantity} left`

  return {
    id: product.id,
    shopId: product.shopId,
    name: product.name,
    description: product.description,
    images: product.images.length > 0 ? product.images : [],
    categoryName: category?.name ?? 'Grocery',
    brand: product.brand,
    weight: product.weight,
    sku: product.sku,
    mrpLabel: formatPaiseToRupees(product.mrpInPaise),
    sellingPriceLabel: formatPaiseToRupees(product.sellingPriceInPaise),
    discountPercent,
    isOnOffer: discountPercent > 0,
    stockQuantity: product.stockQuantity,
    stockLabel,
    inStock,
    rating: product.rating,
    totalReviews: product.totalReviews,
  }
}

export interface ProductReviewItemData {
  id: string
  customerName: string
  rating: 1 | 2 | 3 | 4 | 5
  comment: string
  images: string[]
  timeLabel: string
}

export function mapProductReviewToItemData(review: ProductReview): ProductReviewItemData {
  return {
    id: review.id,
    customerName: review.customerName,
    rating: review.rating,
    comment: review.comment,
    images: review.images,
    timeLabel: formatRelativeTime(review.createdAt),
  }
}
