import { Phone, User, Package } from 'lucide-react'
import { Skeleton, Button, Separator } from '@components/ui'
import { ErrorState, OrderStatusBadge } from '@components/common'
import { formatPaiseToRupees } from '@lib/format'
import type { CustomerUser, Order } from '@types'
import { OrderTimeline } from '@features/customer/orders/components'
import { buildOrderTimeline, getFulfilmentLabel } from '@features/customer/orders/presenters'
import type { SellerAction } from '../presenters'

interface SellerOrderDetailsViewProps {
  isLoading: boolean
  isError: boolean
  order: Order | null
  customer: CustomerUser | null
  action: SellerAction | null
  canCancel: boolean
  onPrimaryAction: () => void
  onCancel: () => void
  isUpdating: boolean
}

export function SellerOrderDetailsView({
  isLoading,
  isError,
  order,
  customer,
  action,
  canCancel,
  onPrimaryAction,
  onCancel,
  isUpdating,
}: SellerOrderDetailsViewProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-56 w-full rounded-2xl" />
      </div>
    )
  }

  if (isError || !order) {
    return <ErrorState title="Couldn't load this order" />
  }

  const timeline = buildOrderTimeline(order)

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Order</p>
            <p className="font-numeric text-base font-bold text-foreground">{order.orderNumber}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        {(action || canCancel) && (
          <div className="mt-3 flex gap-2">
            {action && (
              <Button className="flex-1" onClick={onPrimaryAction} isLoading={isUpdating}>
                {action.label}
              </Button>
            )}
            {canCancel && (
              <Button variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        )}
      </div>

      {customer && (
        <div className="rounded-2xl border border-border bg-card p-4">
          <h2 className="mb-2 font-display text-sm font-semibold text-foreground">Customer</h2>
          <div className="flex items-center gap-2 text-sm text-foreground">
            <User className="h-4 w-4 text-muted-foreground" />
            {customer.displayName}
          </div>
          {customer.phone && (
            <a href={`tel:${customer.phone}`} className="mt-1 flex items-center gap-2 text-sm text-primary hover:underline">
              <Phone className="h-4 w-4" />
              {customer.phone}
            </a>
          )}
        </div>
      )}

      {order.status !== 'cancelled' && (
        <div className="rounded-2xl border border-border bg-card p-4">
          <h2 className="mb-4 font-display text-sm font-semibold text-foreground">Order Progress</h2>
          <OrderTimeline steps={timeline} />
        </div>
      )}

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="mb-2 font-display text-sm font-semibold text-foreground">{getFulfilmentLabel(order.fulfilmentMethod)}</h2>
        {order.deliveryAddress && (
          <p className="text-sm text-muted-foreground">
            {order.deliveryAddress.line1}
            {order.deliveryAddress.line2 ? `, ${order.deliveryAddress.line2}` : ''}, {order.deliveryAddress.city} –{' '}
            {order.deliveryAddress.pincode}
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
        <div className="flex justify-between font-display text-base font-bold text-foreground">
          <span>Total</span>
          <span className="font-numeric">{formatPaiseToRupees(order.totalInPaise)}</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Paid via {order.paymentMethod.toUpperCase()} · {order.paymentStatus}
        </p>
      </div>
    </div>
  )
}
