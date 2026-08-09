import { Link } from 'react-router-dom'
import { Package, ShoppingBag, Bike, X } from 'lucide-react'
import { OrderStatusBadge } from '@components/common'
import { Button } from '@components/ui'
import { ROUTES } from '@config/routes'
import type { SellerAction, SellerOrderListItemData } from '../presenters'

interface SellerOrderListItemProps {
  order: SellerOrderListItemData
  action: SellerAction | null
  canCancel: boolean
  onPrimaryAction: () => void
  onCancel: () => void
  isUpdating: boolean
}

export function SellerOrderListItem({
  order,
  action,
  canCancel,
  onPrimaryAction,
  onCancel,
  isUpdating,
}: SellerOrderListItemProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-3.5">
      <div className="flex items-start justify-between gap-3">
        <Link to={ROUTES.seller.orderDetails(order.id)} className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="font-numeric text-sm font-semibold text-foreground">{order.orderNumber}</span>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">{order.itemsSummary}</p>
          <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              {order.fulfilmentMethod === 'pickup' ? (
                <ShoppingBag className="h-3.5 w-3.5" />
              ) : (
                <Bike className="h-3.5 w-3.5" />
              )}
              {order.fulfilmentMethod === 'pickup' ? 'Pickup' : 'Delivery'}
            </span>
            <span>·</span>
            <span>{order.dateLabel}</span>
            <span>·</span>
            <span className="font-numeric font-medium text-foreground">{order.totalLabel}</span>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-1">
          {!order.itemsSummary && <Package className="h-4 w-4 text-muted-foreground" />}
          {canCancel && (
            <button
              onClick={onCancel}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              aria-label="Cancel order"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {action && (
        <Button size="sm" className="mt-3 w-full" onClick={onPrimaryAction} isLoading={isUpdating}>
          {action.label}
        </Button>
      )}
    </div>
  )
}
