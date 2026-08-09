import { Link } from 'react-router-dom'
import { Package, ChevronRight } from 'lucide-react'
import { OrderStatusBadge } from '@components/common'
import { EmptyState } from '@components/common'
import { ROUTES } from '@config/routes'
import { formatPaiseToRupees, formatRelativeTime } from '@lib/format'
import type { Order } from '@types'

export function RecentOrdersList({ orders }: { orders: Order[] }) {
  if (orders.length === 0) {
    return <EmptyState icon={<Package className="h-8 w-8" />} title="No orders yet" description="New orders will show up here." />
  }

  return (
    <div className="flex flex-col divide-y divide-border">
      {orders.slice(0, 8).map((order) => (
        <Link
          key={order.id}
          to={ROUTES.seller.orderDetails(order.id)}
          className="flex items-center gap-3 py-3 first:pt-0 last:pb-0 hover:opacity-80"
        >
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-numeric text-sm font-semibold text-foreground">{order.orderNumber}</span>
              <OrderStatusBadge status={order.status} />
            </div>
            <p className="text-xs text-muted-foreground">
              {order.items.length} item{order.items.length !== 1 ? 's' : ''} · {formatRelativeTime(order.createdAt)}
            </p>
          </div>
          <span className="font-numeric text-sm font-semibold text-foreground">
            {formatPaiseToRupees(order.totalInPaise)}
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Link>
      ))}
    </div>
  )
}
