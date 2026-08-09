import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '@store'
import { couponsRepository } from '@services/repositories'
import { ROUTES } from '@config/routes'
import type { FulfilmentMethod } from '@types'
import { CartView } from '../views/CartView'
import { useCartShopQuery } from './useCartShopQuery'
import { computeOrderSummary, computeAppliedCouponFromValidated, computeCartSubtotal } from '../presenters'

export function CartContainer() {
  const navigate = useNavigate()

  const items = useCartStore((state) => state.items)
  const shopId = useCartStore((state) => state.shopId)
  const coupon = useCartStore((state) => state.coupon)
  const fulfilmentMethod = useCartStore((state) => state.fulfilmentMethod)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const applyCoupon = useCartStore((state) => state.applyCoupon)
  const removeCoupon = useCartStore((state) => state.removeCoupon)
  const setFulfilmentMethod = useCartStore((state) => state.setFulfilmentMethod)

  const shopQuery = useCartShopQuery(shopId)
  const shop = shopQuery.data ?? null

  // Default to whichever fulfilment method the shop actually offers
  // once we know — avoids leaving the cart in an invalid state.
  useEffect(() => {
    if (!shop || fulfilmentMethod) return
    if (shop.pickupAvailable) setFulfilmentMethod('pickup')
    else if (shop.deliveryAvailable) setFulfilmentMethod('delivery')
  }, [shop, fulfilmentMethod, setFulfilmentMethod])

  const summary = useMemo(
    () => computeOrderSummary(items, shop, coupon, fulfilmentMethod),
    [items, shop, coupon, fulfilmentMethod]
  )

  function handleIncrement(productId: string) {
    const item = items.find((i) => i.productId === productId)
    if (item) updateQuantity(productId, item.quantity + 1)
  }

  function handleDecrement(productId: string) {
    const item = items.find((i) => i.productId === productId)
    if (!item) return
    if (item.quantity <= 1) removeItem(productId)
    else updateQuantity(productId, item.quantity - 1)
  }

  async function handleApplyCoupon(code: string): Promise<{ ok: boolean; message?: string }> {
    if (!shopId) return { ok: false, message: 'Add items to your cart first' }
    const subtotalInPaise = computeCartSubtotal(items)
    const result = await couponsRepository.validate(shopId, code, subtotalInPaise)

    if (!result.ok) {
      const messages: Record<typeof result.reason, string> = {
        not_found: 'Invalid coupon code',
        expired: 'This coupon has expired',
        below_minimum: 'Your order is below the minimum for this coupon',
      }
      return { ok: false, message: messages[result.reason] }
    }

    const applied = computeAppliedCouponFromValidated(
      result.coupon.code,
      result.coupon.discountType,
      result.coupon.discountValue,
      result.coupon.maxDiscountInPaise,
      subtotalInPaise
    )
    applyCoupon(applied)
    return { ok: true }
  }

  function handleFulfilmentChange(method: FulfilmentMethod) {
    setFulfilmentMethod(method)
  }

  function handleCheckout() {
    navigate(ROUTES.customer.checkout)
  }

  return (
    <CartView
      items={items}
      shopName={shop?.name ?? null}
      shopLoading={shopQuery.isLoading}
      onIncrement={handleIncrement}
      onDecrement={handleDecrement}
      onRemove={removeItem}
      fulfilmentMethod={fulfilmentMethod}
      onFulfilmentChange={handleFulfilmentChange}
      pickupAvailable={shop?.pickupAvailable ?? true}
      deliveryAvailable={shop?.deliveryAvailable ?? false}
      appliedCoupon={coupon}
      onApplyCoupon={handleApplyCoupon}
      onRemoveCoupon={removeCoupon}
      summary={summary}
      onCheckout={handleCheckout}
      checkoutDisabled={!summary.meetsMinimumOrder || !fulfilmentMethod}
    />
  )
}
