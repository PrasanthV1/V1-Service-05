import type { Order, OrderStatus } from '@types'
import { formatPaiseToRupees, formatRelativeTime } from '@lib/format'

export type SellerStatusGroup = 'new' | 'accepted' | 'preparing' | 'ready' | 'completed' | 'cancelled'

const GROUP_BY_STATUS: Record<OrderStatus, SellerStatusGroup> = {
  placed: 'new',
  accepted: 'accepted',
  preparing: 'preparing',
  ready_for_pickup: 'ready',
  out_for_delivery: 'ready',
  completed: 'completed',
  cancelled: 'cancelled',
}

export function getSellerStatusGroup(status: OrderStatus): SellerStatusGroup {
  return GROUP_BY_STATUS[status]
}

export interface SellerOrderListItemData {
  id: string
  orderNumber: string
  itemsSummary: string
  totalLabel: string
  status: OrderStatus
  dateLabel: string
  fulfilmentMethod: Order['fulfilmentMethod']
}

export function mapOrderToSellerListItemData(order: Order): SellerOrderListItemData {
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
    itemsSummary,
    totalLabel: formatPaiseToRupees(order.totalInPaise),
    status: order.status,
    dateLabel: formatRelativeTime(order.createdAt),
    fulfilmentMethod: order.fulfilmentMethod,
  }
}
