import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useOrderTracking } from './useOrdersQueries'
import { OrderDetailsView } from '../views/OrderDetailsView'
import { buildOrderTimeline, getFulfilmentLabel } from '../presenters'

export function OrderDetailsContainer() {
  const { orderId } = useParams<{ orderId: string }>()
  const { order, isLoading } = useOrderTracking(orderId)

  const timeline = useMemo(() => (order ? buildOrderTimeline(order) : []), [order])

  return (
    <OrderDetailsView
      isLoading={isLoading}
      isError={!isLoading && !order}
      order={order}
      timeline={timeline}
      fulfilmentLabel={order ? getFulfilmentLabel(order.fulfilmentMethod) : ''}
    />
  )
}
