import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useGeolocation, useTopLevelCategoriesQuery } from '@hooks'
import { useCartStore } from '@store'
import { mapProductToCardData, type ProductCardData } from '@features/customer/home/presenters'
import { ShopView } from '../views/ShopView'
import { useShopQuery, useShopProductsQuery, useShopReviewsQuery } from './useShopQueries'
import { mapShopToHeaderData, mapReviewToItemData } from '../presenters'

export function ShopContainer() {
  const { shopId } = useParams<{ shopId: string }>()
  const { coords } = useGeolocation()
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null)

  const shopQuery = useShopQuery(shopId ?? '')
  const productsQuery = useShopProductsQuery(shopId ?? '')
  const reviewsQuery = useShopReviewsQuery(shopId ?? '')
  const categoriesQuery = useTopLevelCategoriesQuery()

  const cartItems = useCartStore((state) => state.items)
  const addItem = useCartStore((state) => state.addItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  const shopHeaderData = useMemo(
    () => (shopQuery.data ? mapShopToHeaderData(shopQuery.data, coords) : null),
    [shopQuery.data, coords]
  )

  const allProducts = useMemo(
    () => (productsQuery.data ?? []).map(mapProductToCardData),
    [productsQuery.data]
  )

  const visibleProducts = useMemo(() => {
    if (!activeCategoryId) return allProducts
    const rawByCategory = (productsQuery.data ?? []).filter((p) => p.categoryId === activeCategoryId)
    return rawByCategory.map(mapProductToCardData)
  }, [allProducts, activeCategoryId, productsQuery.data])

  const reviews = useMemo(
    () => (reviewsQuery.data ?? []).map(mapReviewToItemData),
    [reviewsQuery.data]
  )

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {}
    for (const item of cartItems) map[item.productId] = item.quantity
    return map
  }, [cartItems])

  function handleAddToCart(product: ProductCardData) {
    if (!shopId) return
    addItem({
      productId: product.id,
      shopId,
      name: product.name,
      imageUrl: product.imageUrl,
      sellingPriceInPaise: product.sellingPriceInPaise,
      mrpInPaise: product.mrpInPaise,
      quantity: 1,
      weight: product.weight,
      maxStock: 99,
    })
  }

  function handleIncrement(productId: string) {
    const current = cartQuantities[productId] ?? 0
    updateQuantity(productId, current + 1)
  }

  function handleDecrement(productId: string) {
    const current = cartQuantities[productId] ?? 0
    if (current <= 1) {
      removeItem(productId)
    } else {
      updateQuantity(productId, current - 1)
    }
  }

  return (
    <ShopView
      isLoading={shopQuery.isLoading}
      isError={shopQuery.isError}
      onRetry={() => shopQuery.refetch()}
      shop={shopHeaderData}
      categories={categoriesQuery.data ?? []}
      activeCategoryId={activeCategoryId}
      onCategorySelect={setActiveCategoryId}
      products={visibleProducts}
      productsLoading={productsQuery.isLoading}
      cartQuantities={cartQuantities}
      onAddToCart={handleAddToCart}
      onIncrement={handleIncrement}
      onDecrement={handleDecrement}
      reviews={reviews}
      reviewsLoading={reviewsQuery.isLoading}
    />
  )
}
