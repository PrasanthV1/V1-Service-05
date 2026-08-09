import type { AppNotification, FulfilmentMethod, Order, OrderStatus, OrderStatusEvent } from '@types'

export function generatePickupOtp(): string {
  return String(Math.floor(1000 + Math.random() * 9000))
}

export function appendStatusEvent(
  history: OrderStatusEvent[],
  status: OrderStatus,
  note?: string
): OrderStatusEvent[] {
  return [...history, { status, timestamp: new Date().toISOString(), ...(note ? { note } : {}) }]
}

export interface SellerAction {
  label: string
  nextStatus: OrderStatus
  variant: 'default' | 'destructive'
  requiresPickupOtpEntry?: boolean
}

/**
 * The single source of truth for "what can a seller do to this order
 * right now". New Order → Accept → Preparing → Ready for
 * Pickup/Out for Delivery → Completed, or Cancel from any
 * not-yet-fulfilled state.
 */
export function getPrimaryAction(status: OrderStatus, fulfilmentMethod: FulfilmentMethod): SellerAction | null {
  switch (status) {
    case 'placed':
      return { label: 'Accept Order', nextStatus: 'accepted', variant: 'default' }
    case 'accepted':
      return { label: 'Start Preparing', nextStatus: 'preparing', variant: 'default' }
    case 'preparing':
      return fulfilmentMethod === 'pickup'
        ? { label: 'Mark Ready for Pickup', nextStatus: 'ready_for_pickup', variant: 'default' }
        : { label: 'Mark Out for Delivery', nextStatus: 'out_for_delivery', variant: 'default' }
    case 'ready_for_pickup':
      return { label: 'Verify OTP & Complete', nextStatus: 'completed', variant: 'default', requiresPickupOtpEntry: true }
    case 'out_for_delivery':
      return { label: 'Mark Delivered', nextStatus: 'completed', variant: 'default' }
    case 'completed':
    case 'cancelled':
      return null
  }
}

export function canCancel(status: OrderStatus): boolean {
  return status === 'placed' || status === 'accepted' || status === 'preparing'
}

const NOTIFICATION_COPY: Partial<Record<OrderStatus, { title: string; body: (order: Order) => string }>> = {
  accepted: {
    title: 'Order accepted',
    body: (order) => `${order.shopName} has accepted your order ${order.orderNumber}.`,
  },
  preparing: {
    title: 'Order being prepared',
    body: (order) => `${order.shopName} is preparing your order ${order.orderNumber}.`,
  },
  ready_for_pickup: {
    title: 'Order ready for pickup',
    body: (order) => `Your order ${order.orderNumber} is ready! Show your pickup code at ${order.shopName}.`,
  },
  out_for_delivery: {
    title: 'Order out for delivery',
    body: (order) => `Your order ${order.orderNumber} from ${order.shopName} is on its way.`,
  },
  completed: {
    title: 'Order completed',
    body: (order) => `Your order ${order.orderNumber} from ${order.shopName} is complete. Enjoy!`,
  },
  cancelled: {
    title: 'Order cancelled',
    body: (order) => `Your order ${order.orderNumber} from ${order.shopName} was cancelled.`,
  },
}

export function buildCustomerNotification(
  order: Order,
  newStatus: OrderStatus,
  notificationId: string
): AppNotification | null {
  const copy = NOTIFICATION_COPY[newStatus]
  if (!copy) return null

  return {
    id: notificationId,
    userId: order.customerId,
    category: 'order',
    title: copy.title,
    body: copy.body(order),
    isRead: false,
    deepLink: `/app/orders/${order.id}`,
    createdAt: new Date().toISOString(),
  }
}
