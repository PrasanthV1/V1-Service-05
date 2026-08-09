export interface Category {
  id: string
  name: string
  slug: string
  iconUrl: string | null
  parentCategoryId: string | null
}

export interface ProductOffer {
  type: 'percentage' | 'flat'
  value: number
  validFrom: string
  validUntil: string
}

export interface Product {
  id: string
  shopId: string
  name: string
  description: string
  images: string[]
  categoryId: string
  brand: string | null

  mrpInPaise: number
  sellingPriceInPaise: number
  offer: ProductOffer | null

  stockQuantity: number
  weight: string // "500 g", "1 kg", "1 L"
  sku: string
  barcode: string | null

  isActive: boolean
  rating: number
  totalReviews: number

  createdAt: string
  updatedAt: string
}

export interface ProductReview {
  id: string
  productId: string
  customerId: string
  customerName: string
  rating: 1 | 2 | 3 | 4 | 5
  comment: string
  images: string[]
  createdAt: string
}

/** Client-side computed discount info — derived by a presenter. */
export interface ProductPricing {
  mrpLabel: string
  sellingPriceLabel: string
  discountPercentLabel: string | null
  isOnOffer: boolean
}
