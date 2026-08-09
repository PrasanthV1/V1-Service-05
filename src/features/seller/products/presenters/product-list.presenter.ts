import type { Product } from '@types'
import { formatDiscountPercent, formatPaiseToRupees } from '@lib/format'

export interface InventoryRowData {
  id: string
  name: string
  imageUrl: string | null
  categoryId: string
  sku: string
  mrpLabel: string
  sellingPriceLabel: string
  discountPercent: number
  stockQuantity: number
  stockLabel: string
  stockTone: 'ok' | 'low' | 'out'
  isActive: boolean
  hasOffer: boolean
}

export function mapProductToInventoryRow(product: Product): InventoryRowData {
  const stockTone: InventoryRowData['stockTone'] =
    product.stockQuantity === 0 ? 'out' : product.stockQuantity <= 5 ? 'low' : 'ok'

  return {
    id: product.id,
    name: product.name,
    imageUrl: product.images[0] ?? null,
    categoryId: product.categoryId,
    sku: product.sku,
    mrpLabel: formatPaiseToRupees(product.mrpInPaise),
    sellingPriceLabel: formatPaiseToRupees(product.sellingPriceInPaise),
    discountPercent: formatDiscountPercent(product.mrpInPaise, product.sellingPriceInPaise),
    stockQuantity: product.stockQuantity,
    stockLabel: product.stockQuantity === 0 ? 'Out of stock' : `${product.stockQuantity} in stock`,
    stockTone,
    isActive: product.isActive,
    hasOffer: Boolean(product.offer),
  }
}
