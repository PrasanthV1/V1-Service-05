import { useMemo, useState } from 'react'
import { useAuthStore } from '@store'
import { OrdersListView } from '../views/OrdersListView'
import { useCustomerOrdersQuery } from './useOrdersQueries'
import { getOrderStatusGroup, mapOrderToListItemData, type OrderStatusGroup } from '../presenters'

export function OrdersListContainer() {
  const user = useAuthStore((state) => state.user)
  const [activeGroup, setActiveGroup] = useState<OrderStatusGroup>('all')

  const ordersQuery = useCustomerOrdersQuery(user?.uid)

  const orders = useMemo(() => {
    const mapped = (ordersQuery.data ?? []).map(mapOrderToListItemData)
    if (activeGroup === 'all') return mapped
    return mapped.filter((order) => getOrderStatusGroup(order.status) === activeGroup)
  }, [ordersQuery.data, activeGroup])

  return (
    <OrdersListView
      isLoading={ordersQuery.isLoading}
      isError={ordersQuery.isError}
      onRetry={() => ordersQuery.refetch()}
      orders={orders}
      activeGroup={activeGroup}
      onGroupChange={setActiveGroup}
    />
  )
}
