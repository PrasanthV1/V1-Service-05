import { Badge } from '@components/ui'
import type { OrderStatus } from '@types'

const STATUS_CONFIG: Record<OrderStatus, { label: string; variant: 'default' | 'accent' | 'success' | 'warning' | 'destructive' | 'secondary' }> = {
  placed: { label: 'Order placed', variant: 'secondary' },
  accepted: { label: 'Accepted', variant: 'default' },
  preparing: { label: 'Preparing', variant: 'warning' },
  ready_for_pickup: { label: 'Ready', variant: 'accent' },
  out_for_delivery: { label: 'Out for delivery', variant: 'accent' },
  completed: { label: 'Completed', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'destructive' },
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const config = STATUS_CONFIG[status]
  return <Badge variant={config.variant}>{config.label}</Badge>
}
