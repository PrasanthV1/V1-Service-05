import { Link } from 'react-router-dom'
import { MapPin, Package, ShoppingBag, Bike, Star } from 'lucide-react'
import { Skeleton, Button, Separator } from '@components/ui'
import { ErrorState, OrderStatusBadge } from '@components/common'
import { ROUTES } from '@config/routes'
import { formatPaiseToRupees } from '@lib/format'
import type { Order } from '@types'
import { OrderTimeline, PickupOtpCard } from '../components'
import type { TimelineStepData } from '../presenters'

interface OrderDetailsViewProps {
  isLoading: boolean
  isError: boolean
  order: Order | null
  timeline: TimelineStepData[]
  fulfilmentLabel: string
}

export function OrderDetailsView({ isLoading, isError, order, timeline, fulfilmentLabel }: OrderDetailsViewProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-56 w-full rounded-2xl" />
      </div>
    )
  }

  if (isError || !order) {
    return <ErrorState title="Couldn't load this order" />
  }

  const isCancelled = order.status === 'cancelled'

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Order</p>
            <p className="font-numeric text-base font-bold text-foreground">{order.orderNumber}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>
        <Link to={ROUTES.customer.shop(order.shopId)} className="mt-1 inline-block text-sm text-primary hover:underline">
          {order.shopName}
        </Link>
      </div>

      {isCancelled ? (
        <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-center text-sm text-destructive">
          This order was cancelled.
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card p-4">
          <h2 className="mb-4 font-display text-sm font-semibold text-foreground">Track Order</h2>
          <OrderTimeline steps={timeline} />
        </div>
      )}

      {order.status === 'ready_for_pickup' && order.pickupOtp && (
        <PickupOtpCard otp={order.pickupOtp} />
      )}

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="mb-2 flex items-center gap-2 font-display text-sm font-semibold text-foreground">
          {order.fulfilmentMethod === 'pickup' ? (
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          ) : (
            <Bike className="h-4 w-4 text-muted-foreground" />
          )}
          {fulfilmentLabel}
        </h2>
        {order.deliveryAddress && (
          <p className="flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {order.deliveryAddress.line1}
              {order.deliveryAddress.line2 ? `, ${order.deliveryAddress.line2}` : ''}, {order.deliveryAddress.city} –{' '}
              {order.deliveryAddress.pincode}
            </span>
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="mb-3 font-display text-sm font-semibold text-foreground">Items</h2>
        <div className="flex flex-col divide-y divide-border">
          {order.items.map((item) => (
            <div key={item.productId} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-secondary">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  <Package className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.weight} · Qty {item.quantity}
                </p>
              </div>
              <span className="font-numeric text-sm font-medium text-foreground">
                {formatPaiseToRupees(item.totalPriceInPaise)}
              </span>
            </div>
          ))}
        </div>

        <Separator className="my-3" />

        <div className="flex flex-col gap-1.5 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span className="font-numeric text-foreground">{formatPaiseToRupees(order.subtotalInPaise)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Delivery charge</span>
            <span className="font-numeric text-foreground">
              {order.deliveryChargeInPaise === 0 ? 'Free' : formatPaiseToRupees(order.deliveryChargeInPaise)}
            </span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Tax</span>
            <span className="font-numeric text-foreground">{formatPaiseToRupees(order.taxInPaise)}</span>
          </div>
          {order.discountInPaise > 0 && (
            <div className="flex justify-between text-primary">
              <span>Discount</span>
              <span className="font-numeric">− {formatPaiseToRupees(order.discountInPaise)}</span>
            </div>
          )}
        </div>
        <Separator className="my-3" />
        <div className="flex justify-between font-display text-base font-bold text-foreground">
          <span>Total</span>
          <span className="font-numeric">{formatPaiseToRupees(order.totalInPaise)}</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Paid via {order.paymentMethod.toUpperCase()} · {order.paymentStatus}
        </p>
      </div>

      {order.status === 'completed' && !order.customerRatingGiven && (
        <Link to={ROUTES.customer.shop(order.shopId)}>
          <Button variant="outline" size="lg" className="w-full">
            <Star className="h-4 w-4" />
            Rate this Shop
          </Button>
        </Link>
      )}
    </div>
  )
}
