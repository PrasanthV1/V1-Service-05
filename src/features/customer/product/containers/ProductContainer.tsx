import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { usersRepository } from '@services/repositories'
import { QUERY_KEYS } from '@config/constants'
import { useAuthStore, useCartStore } from '@store'
import { ROUTES } from '@config/routes'
import { mapProductToCardData } from '@features/customer/home/presenters'
import { ProductView } from '../views/ProductView'
import {
  useProductQuery,
  useProductCategoryQuery,
  useProductReviewsQuery,
  useRelatedProductsQuery,
} from './useProductQueries'
import { mapProductToDetailData, mapProductReviewToItemData } from '../presenters'

export function ProductContainer() {
  const { productId } = useParams<{ productId: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const user = useAuthStore((state) => state.user)
  const setUser = useAuthStore((state) => state.setUser)
  const cartItems = useCartStore((state) => state.items)
  const addItem = useCartStore((state) => state.addItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const setFulfilmentMethod = useCartStore((state) => state.setFulfilmentMethod)

  const [justAdded, setJustAdded] = useState(false)

  const productQuery = useProductQuery(productId ?? '')
  const categoryQuery = useProductCategoryQuery(productQuery.data?.categoryId)
  const relatedQuery = useRelatedProductsQuery(productQuery.data)
  const reviewsQuery = useProductReviewsQuery(productId ?? '')

  const wishlistMutation = useMutation({
    mutationFn: ({ wishlisted }: { wishlisted: boolean }) => {
      if (!user || !productId) throw new Error('Not signed in')
      return usersRepository.setWishlisted(user.uid, productId, wishlisted)
    },
    onMutate: async ({ wishlisted }) => {
      if (!user || user.role !== 'customer') return
      const previousIds = user.wishlistProductIds
      const nextIds = wishlisted
        ? [...previousIds, productId!]
        : previousIds.filter((id) => id !== productId)
      setUser({ ...user, wishlistProductIds: nextIds })
      return { previousIds }
    },
    onError: (_err, _vars, context) => {
      if (!user || user.role !== 'customer' || !context) return
      setUser({ ...user, wishlistProductIds: context.previousIds })
    },
  })

  const product = useMemo(
    () =>
      productQuery.data
        ? mapProductToDetailData(productQuery.data, categoryQuery.data ?? undefined)
        : null,
    [productQuery.data, categoryQuery.data]
  )

  const reviews = useMemo(
    () => (reviewsQuery.data ?? []).map(mapProductReviewToItemData),
    [reviewsQuery.data]
  )

  const relatedProducts = useMemo(
    () => (relatedQuery.data ?? []).map(mapProductToCardData),
    [relatedQuery.data]
  )

  const isWishlisted =
    user?.role === 'customer' && productId ? user.wishlistProductIds.includes(productId) : false

  const cartQuantity = useMemo(() => {
    const item = cartItems.find((i) => i.productId === productId)
    return item?.quantity ?? 0
  }, [cartItems, productId])

  useEffect(() => {
    setJustAdded(false)
  }, [productId])

  function handleAddToCart() {
    if (!productQuery.data || !productId) return
    const p = productQuery.data
    addItem({
      productId: p.id,
      shopId: p.shopId,
      name: p.name,
      imageUrl: p.images[0] ?? null,
      sellingPriceInPaise: p.sellingPriceInPaise,
      mrpInPaise: p.mrpInPaise,
      quantity: 1,
      weight: p.weight,
      maxStock: p.stockQuantity,
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 2000)
  }

  function handleIncrement() {
    if (!productId) return
    updateQuantity(productId, cartQuantity + 1)
  }

  function handleDecrement() {
    if (!productId) return
    if (cartQuantity <= 1) removeItem(productId)
    else updateQuantity(productId, cartQuantity - 1)
  }

  function handleBuyNow() {
    if (cartQuantity === 0) handleAddToCart()
    setFulfilmentMethod('pickup')
    navigate(ROUTES.customer.checkout)
  }

  function handleToggleWishlist() {
    if (!user) {
      navigate(ROUTES.login)
      return
    }
    wishlistMutation.mutate(
      { wishlisted: !isWishlisted },
      { onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.currentUser }) }
    )
  }

  return (
    <ProductView
      isLoading={productQuery.isLoading}
      isError={productQuery.isError}
      onRetry={() => productQuery.refetch()}
      product={product}
      isWishlisted={isWishlisted}
      onToggleWishlist={handleToggleWishlist}
      wishlistDisabled={wishlistMutation.isPending}
      cartQuantity={cartQuantity}
      onAddToCart={handleAddToCart}
      onIncrement={handleIncrement}
      onDecrement={handleDecrement}
      onBuyNow={handleBuyNow}
      justAdded={justAdded}
      reviews={reviews}
      reviewsLoading={reviewsQuery.isLoading}
      relatedProducts={relatedProducts}
      relatedLoading={relatedQuery.isLoading}
    />
  )
}
