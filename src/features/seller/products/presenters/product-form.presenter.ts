import type { Product } from '@types'
import type { ProductFormValues, ProductFormInput } from '../schemas'

export function mapProductToFormValues(product: Product): ProductFormInput {
  return {
    name: product.name,
    description: product.description,
    categoryId: product.categoryId,
    brand: product.brand ?? '',
    weight: product.weight,
    sku: product.sku,
    barcode: product.barcode ?? '',
    mrp: product.mrpInPaise / 100,
    sellingPrice: product.sellingPriceInPaise / 100,
    stockQuantity: product.stockQuantity,
    isActive: product.isActive,
    hasOffer: Boolean(product.offer),
    offerDiscountPercent: product.offer?.type === 'percentage' ? product.offer.value : undefined,
    offerValidUntil: product.offer?.validUntil.slice(0, 10),
  }
}

interface BuildProductInput {
  id: string
  shopId: string
  images: string[]
  existingRating?: number
  existingTotalReviews?: number
  existingCreatedAt?: string
}

export function buildProductFromForm(values: ProductFormValues, input: BuildProductInput): Product {
  const nowIso = new Date().toISOString()

  return {
    id: input.id,
    shopId: input.shopId,
    name: values.name,
    description: values.description ?? '',
    images: input.images,
    categoryId: values.categoryId,
    brand: values.brand?.trim() ? values.brand.trim() : null,

    mrpInPaise: Math.round(values.mrp * 100),
    sellingPriceInPaise: Math.round(values.sellingPrice * 100),
    offer:
      values.hasOffer && values.offerDiscountPercent && values.offerValidUntil
        ? {
            type: 'percentage',
            value: values.offerDiscountPercent,
            validFrom: nowIso,
            validUntil: new Date(values.offerValidUntil).toISOString(),
          }
        : null,

    stockQuantity: values.stockQuantity,
    weight: values.weight,
    sku: values.sku,
    barcode: values.barcode?.trim() ? values.barcode.trim() : null,

    isActive: values.isActive,
    rating: input.existingRating ?? 0,
    totalReviews: input.existingTotalReviews ?? 0,

    createdAt: input.existingCreatedAt ?? nowIso,
    updatedAt: nowIso,
  }
}
