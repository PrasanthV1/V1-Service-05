import type { Order, OrderStatus } from '@types'
import { formatPaiseToRupees, formatRelativeTime } from '@lib/format'

export type OrderStatusGroup = 'all' | 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled'

const GROUP_BY_STATUS: Record<OrderStatus, OrderStatusGroup> = {
  placed: 'pending',
  accepted: 'pending',
  preparing: 'preparing',
  ready_for_pickup: 'ready',
  out_for_delivery: 'ready',
  completed: 'completed',
  cancelled: 'cancelled',
}

export function getOrderStatusGroup(status: OrderStatus): OrderStatusGroup {
  return GROUP_BY_STATUS[status]
}

export interface OrderListItemData {
  id: string
  orderNumber: string
  shopName: string
  thumbnailUrl: string | null
  itemsSummary: string
  totalLabel: string
  status: OrderStatus
  dateLabel: string
}

export function mapOrderToListItemData(order: Order): OrderListItemData {
  const firstItem = order.items[0]
  const extraCount = order.items.length - 1
  const itemsSummary =
    order.items.length === 0
      ? ''
      : extraCount > 0
        ? `${firstItem!.name} +${extraCount} more`
        : firstItem!.name

  return {
    id: order.id,
    orderNumber: order.orderNumber,
    shopName: order.shopName,
    thumbnailUrl: firstItem?.imageUrl ?? null,
    itemsSummary,
    totalLabel: formatPaiseToRupees(order.totalInPaise),
    status: order.status,
    dateLabel: formatRelativeTime(order.createdAt),
  }
}
