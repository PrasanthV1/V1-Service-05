import { Link } from 'react-router-dom'
import { Package, ChevronRight } from 'lucide-react'
import { OrderStatusBadge } from '@components/common'
import { ROUTES } from '@config/routes'
import type { OrderListItemData } from '../presenters'

export function OrderListItem({ order }: { order: OrderListItemData }) {
  return (
    <Link
      to={ROUTES.customer.orderDetails(order.id)}
      className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 transition-colors hover:bg-secondary"
    >
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
        {order.thumbnailUrl ? (
          <img src={order.thumbnailUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <Package className="h-6 w-6 text-muted-foreground" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate font-display text-sm font-semibold text-foreground">{order.shopName}</p>
          <OrderStatusBadge status={order.status} />
        </div>
        <p className="truncate text-xs text-muted-foreground">{order.itemsSummary}</p>
        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-numeric">{order.orderNumber}</span>
          <span>·</span>
          <span>{order.dateLabel}</span>
          <span>·</span>
          <span className="font-numeric font-medium text-foreground">{order.totalLabel}</span>
        </div>
      </div>

      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
    </Link>
  )
}
