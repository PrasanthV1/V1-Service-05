import { ReceiptText } from 'lucide-react'
import { Skeleton } from '@components/ui'
import { EmptyState, ErrorState } from '@components/common'
import { StatusTabs, OrderListItem } from '../components'
import type { OrderListItemData, OrderStatusGroup } from '../presenters'

interface OrdersListViewProps {
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  orders: OrderListItemData[]
  activeGroup: OrderStatusGroup
  onGroupChange: (group: OrderStatusGroup) => void
}

export function OrdersListView({
  isLoading,
  isError,
  onRetry,
  orders,
  activeGroup,
  onGroupChange,
}: OrdersListViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-display text-lg font-bold text-foreground">Your Orders</h1>
      <StatusTabs active={activeGroup} onChange={onGroupChange} />

      {isLoading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState title="Couldn't load your orders" onRetry={onRetry} />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={<ReceiptText className="h-8 w-8" />}
          title="No orders here yet"
          description="Orders you place will show up in this list."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map((order) => (
            <OrderListItem key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}
