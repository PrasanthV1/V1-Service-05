import { AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ShoppingCart, ChevronRight } from 'lucide-react'
import { Button, Skeleton } from '@components/ui'
import { EmptyState } from '@components/common'
import { ROUTES } from '@config/routes'
import type { AppliedCoupon, CartItem, FulfilmentMethod } from '@types'
import { CartItemRow, CouponInput, FulfilmentToggle, OrderSummaryCard } from '../components'
import type { OrderSummary } from '../presenters'

interface CartViewProps {
  items: CartItem[]
  shopName: string | null
  shopLoading: boolean

  onIncrement: (productId: string) => void
  onDecrement: (productId: string) => void
  onRemove: (productId: string) => void

  fulfilmentMethod: FulfilmentMethod | null
  onFulfilmentChange: (method: FulfilmentMethod) => void
  pickupAvailable: boolean
  deliveryAvailable: boolean

  appliedCoupon: AppliedCoupon | null
  onApplyCoupon: (code: string) => Promise<{ ok: boolean; message?: string }>
  onRemoveCoupon: () => void

  summary: OrderSummary
  onCheckout: () => void
  checkoutDisabled: boolean
}

export function CartView({
  items,
  shopName,
  shopLoading,
  onIncrement,
  onDecrement,
  onRemove,
  fulfilmentMethod,
  onFulfilmentChange,
  pickupAvailable,
  deliveryAvailable,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  summary,
  onCheckout,
  checkoutDisabled,
}: CartViewProps) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingCart className="h-8 w-8" />}
        title="Your cart is empty"
        description="Add products from a shop to get started."
        actionLabel="Browse shops"
        onAction={() => (window.location.href = ROUTES.customer.home)}
      />
    )
  }

  return (
    <div className="flex flex-col gap-5 pb-28 sm:pb-6">
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="mb-1 flex items-center justify-between">
          <h1 className="font-display text-base font-bold text-foreground">Your Cart</h1>
          {shopLoading ? (
            <Skeleton className="h-4 w-24" />
          ) : (
            shopName && (
              <Link to={ROUTES.customer.shop(items[0]?.shopId)} className="flex items-center gap-1 text-sm text-primary hover:underline">
                {shopName}
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            )
          )}
        </div>

        <div className="divide-y divide-border">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <CartItemRow
                key={item.productId}
                item={item}
                onIncrement={() => onIncrement(item.productId)}
                onDecrement={() => onDecrement(item.productId)}
                onRemove={() => onRemove(item.productId)}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="mb-3 font-display text-sm font-semibold text-foreground">How would you like it?</h2>
        <FulfilmentToggle
          value={fulfilmentMethod}
          onChange={onFulfilmentChange}
          pickupAvailable={pickupAvailable}
          deliveryAvailable={deliveryAvailable}
        />
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Coupon</h2>
        <CouponInput appliedCoupon={appliedCoupon} onApply={onApplyCoupon} onRemove={onRemoveCoupon} />
      </div>

      <OrderSummaryCard summary={summary} />

      {!summary.meetsMinimumOrder && (
        <p className="text-center text-sm font-medium text-warning">
          Add {(summary.amountNeededForMinimumInPaise / 100).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} more to meet the shop&apos;s minimum order.
        </p>
      )}

      <div className="glass-panel fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-2xl p-3 sm:sticky sm:bottom-4">
        <div>
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="font-numeric text-lg font-bold text-foreground">{summary.labels.total}</p>
        </div>
        <Button size="lg" onClick={onCheckout} disabled={checkoutDisabled}>
          Proceed to Checkout
        </Button>
      </div>
    </div>
  )
}
