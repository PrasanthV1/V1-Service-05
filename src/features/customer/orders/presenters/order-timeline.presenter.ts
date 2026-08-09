import type { FulfilmentMethod, Order, OrderStatus, OrderStatusEvent } from '@types'
import { formatRelativeTime } from '@lib/format'

export interface TimelineStepData {
  status: OrderStatus
  label: string
  timeLabel: string | null
  state: 'done' | 'current' | 'upcoming'
}

const PICKUP_FLOW: OrderStatus[] = ['placed', 'accepted', 'preparing', 'ready_for_pickup', 'completed']
const DELIVERY_FLOW: OrderStatus[] = ['placed', 'accepted', 'preparing', 'out_for_delivery', 'completed']

const STEP_LABEL: Record<OrderStatus, string> = {
  placed: 'Order Placed',
  accepted: 'Accepted by Shop',
  preparing: 'Preparing',
  ready_for_pickup: 'Ready for Pickup',
  out_for_delivery: 'Out for Delivery',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export function buildOrderTimeline(order: Order): TimelineStepData[] {
  const flow = order.fulfilmentMethod === 'pickup' ? PICKUP_FLOW : DELIVERY_FLOW
  const historyByStatus = new Map<OrderStatus, OrderStatusEvent>(
    order.statusHistory.map((event) => [event.status, event])
  )
  const currentIndex = flow.indexOf(order.status)

  return flow.map((status, index) => {
    const event = historyByStatus.get(status)
    const state: TimelineStepData['state'] =
      index < currentIndex || (index === currentIndex && status === 'completed')
        ? 'done'
        : index === currentIndex
          ? 'current'
          : 'upcoming'

    return {
      status,
      label: STEP_LABEL[status],
      timeLabel: event ? formatRelativeTime(event.timestamp) : null,
      state,
    }
  })
}

export function getFulfilmentLabel(method: FulfilmentMethod): string {
  return method === 'pickup' ? 'Store Pickup' : 'Home Delivery'
}
